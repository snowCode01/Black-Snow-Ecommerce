import Visitor from '../models/Visitor.js';

export const trackVisitorIP = async (req, res, next) => {
  try {
    const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'] || 'Unknown';
    
    // Create an entry quietly in the background without blocking the user
    Visitor.create({ ipAddress, userAgent }).catch(err => {
      // Intentionally ignoring errors to ensure this middleware doesn't disrupt user experience
    });

  } catch (error) {
    // Ignore error
  }
  
  next();
};
