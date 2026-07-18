import Analytics from '../models/Analytics.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

// @desc    Get dashboard metrics and analytics
// @route   GET /api/analytics
// @access  Private/Admin
export const getAnalytics = async (req, res) => {
  try {
    const totalRevenueResult = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    const totalRevenue = totalRevenueResult.length > 0 ? totalRevenueResult[0].total : 0;
    
    const totalOrders = await Order.countDocuments({});
    const totalUsers = await User.countDocuments({});
    const totalProducts = await Product.countDocuments({});

    // Fetch daily analytics (Mocking a recent one if none)
    let latestAnalytics = await Analytics.findOne().sort({ date: -1 });

    res.json({
      totalRevenue,
      totalOrders,
      totalUsers,
      totalProducts,
      latestAnalytics
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
