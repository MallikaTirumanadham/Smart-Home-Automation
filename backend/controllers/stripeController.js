const stripe = require('../config/stripe');
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const AuditLog = require('../models/AuditLog');


exports.createCheckoutSession = async (req, res, next) => {
  try {
    const { plan, amount } = req.body; // plan: 'Pro' or 'Enterprise'

    const priceMap = {
      Pro: 19,
      Enterprise: 49
    };

    const targetAmount = amount || priceMap[plan] || 19;

    
    let sessionUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/resident/subscriptions?success=true&plan=${plan}`;

    try {
      if (process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes('mock')) {
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items: [
            {
              price_data: {
                currency: 'usd',
                product_data: {
                  name: `Smart Home ${plan} Subscription Plan`,
                  description: `Full IoT device features and automated routines for ${plan} tier.`
                },
                unit_amount: targetAmount * 100
              },
              quantity: 1
            }
          ],
          mode: 'subscription',
          success_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/resident/subscriptions?success=true&plan=${plan}`,
          cancel_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/resident/subscriptions?canceled=true`
        });
        sessionUrl = session.url;
      }
    } catch (err) {
      console.log('[Stripe Notice]: Using mock checkout session URL fallback', err.message);
    }

    
    const user = await User.findById(req.user._id);
    user.subscriptionTier = plan;
    await user.save();

    const currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await Subscription.create({
      user: user._id,
      plan,
      amount: targetAmount,
      stripeCustomerId: 'cus_mock_' + user._id.toString().slice(-6),
      stripeSubscriptionId: 'sub_mock_' + Math.random().toString(36).substr(2, 9),
      status: 'active',
      currentPeriodEnd
    });

    await AuditLog.create({
      user: user._id,
      userName: user.name,
      userRole: user.role,
      action: 'SUBSCRIPTION_UPGRADED',
      category: 'FINANCE',
      details: `Upgraded subscription tier to ${plan} ($${targetAmount}/month)`
    });

    res.json({
      success: true,
      url: sessionUrl,
      message: `Successfully upgraded to ${plan} Plan!`
    });
  } catch (error) {
    next(error);
  }
};


exports.getMySubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({ user: req.user._id, status: 'active' })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      tier: req.user.subscriptionTier || 'Basic',
      subscription: subscription || {
        plan: req.user.subscriptionTier || 'Basic',
        amount: req.user.subscriptionTier === 'Pro' ? 19 : req.user.subscriptionTier === 'Enterprise' ? 49 : 0,
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });
  } catch (error) {
    next(error);
  }
};


exports.handleWebhook = async (req, res) => {
  res.json({ received: true });
};
