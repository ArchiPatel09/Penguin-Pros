const Provider = require('../models/Provider');

exports.getServices = async (req, res) => {
  try {
    const services = await Provider.distinct('services');
    res.status(200).json({
      status: 'success',
      data: {
        services
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getService = async (req, res) => {
  try {
    const providers = await Provider.find({ services: req.params.id });
    res.status(200).json({
      status: 'success',
      results: providers.length,
      data: {
        providers
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};