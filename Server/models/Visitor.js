import mongoose from 'mongoose';

const visitorSchema = new mongoose.Schema(
  {
    ipAddress: { type: String, required: true },
    userAgent: { type: String },
    visitedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Visitor = mongoose.model('Visitor', visitorSchema);

export default Visitor;
