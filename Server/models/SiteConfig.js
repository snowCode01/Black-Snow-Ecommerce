import mongoose from 'mongoose';

const siteConfigSchema = new mongoose.Schema(
  {
    appearance: {
      primaryColor: { type: String, default: '#0ea5e9' },
      accentColor: { type: String, default: '#f97316' },
      surfaceColor: { type: String, default: '#ffffff' },
      mode: { type: String, enum: ['light', 'dark'], default: 'light' },
      logoText: { type: String, default: 'Black Snow' },
      fontFamily: { type: String, default: 'Inter' },
      borderRadius: { type: String, default: '0.5rem' },
    },
    storeName: { type: String, default: 'Black Snow' },
    contactEmail: { type: String, default: 'support@blacksnow.com' },
    socialLinks: {
      facebook: { type: String },
      twitter: { type: String },
      instagram: { type: String },
    },
    killSwitches: {
      homePageActive: { type: Boolean, default: true },
      productsPageActive: { type: Boolean, default: true },
      cartActive: { type: Boolean, default: true },
      checkoutActive: { type: Boolean, default: true },
    },
    maintenanceMode: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const SiteConfig = mongoose.model('SiteConfig', siteConfigSchema);

export default SiteConfig;
