const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    plan: { type: String, enum: ['Basic', 'Pro', 'Enterprise'], required: true },
    stripeCustomerId: { type: String, default: '' },
    stripeSubscriptionId: { type: String, default: '' },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['active', 'canceled', 'past_due'], default: 'active' },
    currentPeriodEnd: { type: Date, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Subscription', subscriptionSchema);
