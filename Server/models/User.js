import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    avatar: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    dateOfBirth: { type: Date },
    lastSeen: { type: Date, default: Date.now },
    ipAddress: { type: String },
    isBanned: { type: Boolean, default: false },
    banReason: { type: String },
    lastLoginDate: { type: Date },
    permissions: [{ type: String }],
  },
  { timestamps: true }
);

// Virtual for online status: Consider user "online" if lastSeen is within the last 5 minutes
userSchema.virtual('isOnline').get(function () {
  if (!this.lastSeen) return false;
  const now = new Date();
  const diffInMinutes = (now - this.lastSeen) / 1000 / 60;
  return diffInMinutes <= 5;
});

// Ensure virtuals are included when converting to JSON
userSchema.set('toJSON', { virtuals: true });
userSchema.set('toObject', { virtuals: true });

// Pre-save hook to hash password using native crypto
import crypto from 'crypto';

userSchema.pre('save', function () {
  if (!this.isModified('password')) {
    return;
  }
  // Hash the password using SHA-256 without external libraries
  this.password = crypto.createHash('sha256').update(this.password).digest('hex');
});

// Method to match password
userSchema.methods.matchPassword = function (enteredPassword) {
  const hashedEntered = crypto.createHash('sha256').update(enteredPassword).digest('hex');
  return hashedEntered === this.password;
};

userSchema.methods.generateToken = function () {
  return jwt.sign({ id: this._id, role: this.role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const User = mongoose.model('User', userSchema);

export default User;
