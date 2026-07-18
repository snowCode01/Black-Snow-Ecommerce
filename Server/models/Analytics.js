import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true, unique: true },
    totalRevenue: { type: Number, default: 0 },
    totalOrders: { type: Number, default: 0 },
    totalVisits: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 },
    topProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  },
  { timestamps: true }
);

const Analytics = mongoose.model('Analytics', analyticsSchema);

export default Analytics;
