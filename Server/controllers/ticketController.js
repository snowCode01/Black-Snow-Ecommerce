import SupportTicket from '../models/SupportTicket.js';

// @desc    Create a new ticket
// @route   POST /api/tickets
// @access  Private
export const createTicket = async (req, res) => {
  try {
    const { subject, issueType, message, attachments } = req.body;
    const ticket = new SupportTicket({
      user: req.user._id,
      subject,
      issueType,
      message,
      attachments,
    });
    const createdTicket = await ticket.save();
    res.status(201).json(createdTicket);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get user tickets
// @route   GET /api/tickets/my
// @access  Private
export const getMyTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user._id });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
