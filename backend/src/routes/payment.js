const express = require('express');
const router = express.Router();
const axios = require('axios');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

const SSLCOMMERZ_API = process.env.SSLCOMMERZ_IS_LIVE === 'true'
  ? 'https://securepay.sslcommerz.com/gwprocess/v4/api.php'
  : 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php';

// @POST /api/payment/init — initiate SSLCommerz payment
router.post('/init', protect, async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId).populate('user', 'name email phone');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });

    if (order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    const transactionId = 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6).toUpperCase();

    const paymentData = {
      store_id: process.env.SSLCOMMERZ_STORE_ID,
      store_passwd: process.env.SSLCOMMERZ_STORE_PASSWORD,
      total_amount: order.total,
      currency: 'BDT',
      tran_id: transactionId,
      success_url: `${process.env.FRONTEND_URL}/payment/success?tran_id=${transactionId}`,
      fail_url: `${process.env.FRONTEND_URL}/payment/fail?tran_id=${transactionId}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment/cancel?tran_id=${transactionId}`,
      ipn_url: `${req.protocol}://${req.get('host')}/api/payment/ipn`,
      cus_name: order.delivery.name,
      cus_email: order.user.email,
      cus_add1: order.delivery.address,
      cus_city: order.delivery.city,
      cus_country: 'Bangladesh',
      cus_phone: order.delivery.phone,
      ship_name: order.delivery.name,
      ship_add1: order.delivery.address,
      ship_city: order.delivery.city,
      ship_country: 'Bangladesh',
      product_name: order.items.map((i) => i.product).join(', '),
      product_category: 'Automotive Lighting',
      product_profile: 'general',
      value_a: orderId,
    };

    const response = await axios.post(SSLCOMMERZ_API, new URLSearchParams(paymentData), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    const data = response.data;

    if (data.status === 'SUCCESS') {
      // Save transaction ID to order
      order.transactionId = transactionId;
      order.paymentMethod = 'sslcommerz';
      await order.save();

      res.json({ success: true, paymentUrl: data.GatewayPageURL, transactionId });
    } else {
      res.status(400).json({ success: false, message: 'Could not initiate payment. Try again.' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @POST /api/payment/ipn — SSLCommerz IPN (Instant Payment Notification)
router.post('/ipn', async (req, res) => {
  try {
    const { tran_id, status, val_id, value_a: orderId } = req.body;

    if (!orderId || !tran_id) return res.status(400).send('Bad request');

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).send('Order not found');

    if (status === 'VALID' || status === 'VALIDATED') {
      order.paymentStatus = 'paid';
      order.orderStatus = 'confirmed';
      order.transactionId = tran_id;
    } else if (status === 'FAILED') {
      order.paymentStatus = 'failed';
    }

    await order.save();
    res.status(200).send('IPN received');
  } catch (error) {
    res.status(500).send('Server error');
  }
});

// @POST /api/payment/verify — verify payment after redirect
router.post('/verify', protect, async (req, res) => {
  try {
    const { transactionId } = req.body;

    const order = await Order.findOne({ transactionId });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });

    res.json({
      success: true,
      paymentStatus: order.paymentStatus,
      orderStatus: order.orderStatus,
      order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @POST /api/payment/cod — Cash on Delivery order confirm
router.post('/cod', protect, async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    order.paymentMethod = 'cod';
    order.paymentStatus = 'pending';
    order.orderStatus = 'confirmed';
    await order.save();

    res.json({ success: true, message: 'Cash on delivery order confirmed.', order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
