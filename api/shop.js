import { loadClosed, isClosedDate, slotFits, hoursFor } from './_closed-days.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      orderType,
      pickupDate,
      pickupTime,
      deliveryAddress,
      deliveryDate,
      deliveryTime,
      deliveryFee,
      subtotal,
      total,
      items,
      specialRequests
    } = req.body;

    // Same 3-day rule on the server, counted in Lithuanian time
    const dateWanted = orderType === 'delivery' ? deliveryDate : pickupDate;
    if (dateWanted) {
      const earliest = new Date(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vilnius' }).format(new Date()) + 'T00:00:00Z');
      earliest.setUTCDate(earliest.getUTCDate() + 3);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateWanted) || dateWanted < earliest.toISOString().slice(0, 10)) {
        return res.status(400).json({ success: false, message: `Orders need at least 3 days' notice. The earliest date is ${earliest.toISOString().slice(0, 10)}.` });
      }
    }

    // No pick-ups on days the café is closed (set in admin)
    if (dateWanted) {
      let closed = null;
      try { closed = await loadClosed(); } catch (e) { console.error('Could not load closed days', e); }
      if (isClosedDate(closed, dateWanted)) {
        return res.status(400).json({ success: false, message: `We're closed on ${dateWanted}. Please pick another date.` });
      }
      // The pick-up time must be inside that day's opening hours
      if (closed && orderType !== 'delivery' && !slotFits(closed, dateWanted, pickupTime)) {
        const h = hoursFor(closed, dateWanted);
        return res.status(400).json({ success: false, message: `On ${dateWanted} pick-up is possible ${h.open}–${h.close}. Please choose another time.` });
      }
    }

    if (!customerName || !customerEmail || !items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and at least one item are required.'
      });
    }

    // Build items list for email
    const itemsList = items
      .map(item => {
        const name = item.name || (item.id != null ? `Product #${item.id}` : 'Unknown product');
        const size = item.size && item.size !== 'Standard' ? ` (${item.size})` : '';
        if (item.custom) return `• ${name}${size} x${item.quantity} — PRICE TO BE AGREED (custom size: contact the customer)`;
        return `• ${name}${size} x${item.quantity} — €${(item.price * item.quantity).toFixed(2)}`;
      })
      .join('\n');

    const orderDetails = orderType === 'delivery'
      ? `Delivery Address: ${deliveryAddress}\nDelivery Date: ${deliveryDate}\nDelivery Time: ${deliveryTime}\nDelivery Fee: €${deliveryFee.toFixed(2)}`
      : `Pickup Date: ${pickupDate}\nPickup Time: ${pickupTime}`;

    const emailContent = `
NEW ORDER — Coco's Café

Customer:
  Name: ${customerName}
  Email: ${customerEmail}
  Phone: ${customerPhone || 'Not provided'}

Order Type: ${orderType === 'delivery' ? 'Delivery' : 'Pickup'}
${orderDetails}

Items:
${itemsList}

Subtotal: €${subtotal.toFixed(2)}
Total: €${total.toFixed(2)}

Special Requests:
${specialRequests || 'None'}
    `.trim();

    if (!process.env.RESEND_API_KEY) {
      console.log('Order received without email delivery configured:\n' + emailContent);
      return res.status(200).json({
        success: true,
        message: 'Order request received. We will confirm it shortly.'
      });
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Coco\'s Café Orders <order@order.kavinecoco.com>',
        to: 'info@kavinecoco.com',
        reply_to: customerEmail,
        subject: `New Order from ${customerName} — €${total.toFixed(2)}`,
        text: emailContent
      })
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('Resend error:', result);
      return res.status(500).json({
        success: false,
        message: 'Failed to place order. Please try again.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Order placed successfully!'
    });

  } catch (error) {
    console.error('Order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.'
    });
  }
}
