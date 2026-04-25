import express from 'express';
import axios from 'axios';
// Note: You must include the .js extension for local files in ES Modules.
// Adjust this import based on exactly what you exported from your auth file.
import { authenticate } from '../middleware/auth.js'; 

const router = express.Router();

// Flutterwave API Key
const FLUTTERWAVE_SECRET_KEY = process.env.FLUTTERWAVE_SECRET_KEY || 'FLWSECK_TEST-DUMMY-KEY';
const FLUTTERWAVE_API_URL = 'https://api.flutterwave.com/v3';

// Store subscription data (in production, use a database)
const subscriptions = new Map();

// Initiate Flutterwave payment
router.post('/flutterwave', authenticate, async (req, res) => {
  try {
    const { amount, email, phone, fullName, planName, userRole, currency } = req.body;
    const userId = req.user.id || req.user._id;

    // Validate input
    if (!amount || !email || !phone || !fullName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Create payment reference
    const paymentRef = `PLASMO-${userRole.toUpperCase()}-${Date.now()}`;

    // Call Flutterwave API to initialize payment
    const response = await axios.post(
      `${FLUTTERWAVE_API_URL}/payments`,
      {
        tx_ref: paymentRef,
        amount: amount,
        currency: currency || 'NGN',
        payment_options: 'card,banktransfer,ussd',
        customer: {
          email: email,
          phone_number: phone,
          name: fullName
        },
        meta: {
          userId: userId,
          userRole: userRole,
          planName: planName
        },
        customizations: {
          title: 'PlasmoX Health - Subscription',
          description: `${planName} - ${amount} ${currency || 'NGN'}/month`,
          logo: 'https://your-app-logo.com/logo.png'
        },
        redirect_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/payment-verify?reference=${paymentRef}`
      },
      {
        headers: {
          Authorization: `Bearer ${FLUTTERWAVE_SECRET_KEY}`
        }
      }
    );

    if (response.data.status === 'success') {
      res.json({
        success: true,
        data: {
          link: response.data.data.link,
          reference: paymentRef
        }
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Failed to initiate payment',
        data: response.data
      });
    }
  } catch (error) {
    console.error('Flutterwave error:', error.response?.data || error.message);
    res.status(500).json({
      message: 'Payment initialization failed',
      error: error.response?.data || error.message
    });
  }
});

// Verify payment
router.post('/verify', authenticate, async (req, res) => {
  try {
    // Expected to receive transactionId from the frontend after Flutterwave redirects
    const { transactionId } = req.body; 
    const userId = req.user.id || req.user._id;
    const userRole = req.user.role;

    if (!transactionId) {
      return res.status(400).json({ message: 'Transaction ID is required' });
    }

    // Verify payment with Flutterwave
    const response = await axios.get(
      `${FLUTTERWAVE_API_URL}/transactions/${transactionId}/verify`,
      {
        headers: {
          Authorization: `Bearer ${FLUTTERWAVE_SECRET_KEY}`
        }
      }
    );

    if (response.data.status === 'success' && response.data.data.status === 'successful') {
      const paymentData = response.data.data;

      // Store subscription data
      const subscriptionKey = `sub_${userId}`;
      subscriptions.set(subscriptionKey, {
        userId: userId,
        userRole: userRole,
        amount: paymentData.amount,
        currency: paymentData.currency,
        status: 'active',
        transactionId: paymentData.id,
        reference: paymentData.tx_ref,
        paymentDate: new Date(),
        nextBillingDate: getNextBillingDate(),
        planName: paymentData.meta?.planName || 'Premium Plan'
      });

      res.json({
        success: true,
        message: 'Payment verified and subscription activated',
        subscription: subscriptions.get(subscriptionKey)
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment verification failed'
      });
    }
  } catch (error) {
    console.error('Verification error:', error.response?.data || error.message);
    res.status(500).json({
      message: 'Payment verification failed',
      error: error.response?.data || error.message
    });
  }
});

// Get subscription status
router.get('/subscription-status', authenticate, (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const subscriptionKey = `sub_${userId}`;
    const subscription = subscriptions.get(subscriptionKey);

    if (subscription) {
      res.json({
        isActive: subscription.status === 'active',
        planName: subscription.planName,
        amount: subscription.amount,
        currency: subscription.currency,
        nextBillingDate: subscription.nextBillingDate,
        transactionId: subscription.transactionId
      });
    } else {
      res.json({
        isActive: false,
        planName: null,
        amount: null,
        currency: null,
        nextBillingDate: null,
        transactionId: null
      });
    }
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching subscription status',
      error: error.message
    });
  }
});

// Cancel subscription
router.post('/cancel', authenticate, (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const subscriptionKey = `sub_${userId}`;
    const subscription = subscriptions.get(subscriptionKey);

    if (!subscription) {
      return res.status(404).json({ message: 'No active subscription found' });
    }

    subscription.status = 'cancelled';
    res.json({
      success: true,
      message: 'Subscription cancelled successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error cancelling subscription',
      error: error.message
    });
  }
});

// Helper function to calculate next billing date
function getNextBillingDate() {
  const date = new Date();
  date.setMonth(date.getMonth() + 1);
  return date;
}

// Replaced module.exports with export default
export default router;