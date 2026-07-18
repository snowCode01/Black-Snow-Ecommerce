import User from '../models/User.js';

export const updateLastSeen = async (req, res, next) => {
  if (req.user) {
    try {
      await User.findByIdAndUpdate(req.user._id, { lastSeen: Date.now() });
    } catch (error) {
      console.error('Error updating lastSeen:', error);
    }
  }
  next();
};
