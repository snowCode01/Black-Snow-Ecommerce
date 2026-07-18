import SiteConfig from '../models/SiteConfig.js';

// @desc    Get site configuration
// @route   GET /api/config
// @access  Public
export const getConfig = async (req, res) => {
  try {
    let config = await SiteConfig.findOne();
    if (!config) {
      config = await SiteConfig.create({}); // Create default if none exists
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update site configuration
// @route   PUT /api/config
// @access  Private/Admin
export const updateConfig = async (req, res) => {
  try {
    let config = await SiteConfig.findOne();
    if (!config) {
      config = new SiteConfig({});
    }

    config.appearance = req.body.appearance || config.appearance;
    config.killSwitches = req.body.killSwitches || config.killSwitches;
    if (req.body.maintenanceMode !== undefined) {
      config.maintenanceMode = req.body.maintenanceMode;
    }

    const updatedConfig = await config.save();
    res.json(updatedConfig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
