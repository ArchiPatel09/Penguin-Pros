const express = require('express');
const { getProviders, getProvider, createProvider, updateProvider, deleteProvider } = require('../controllers/providerController');
const router = express.Router();

router.route('/')
  .get(getProviders)
  .post(createProvider);

router.route('/:id')
  .get(getProvider)
  .patch(updateProvider)
  .delete(deleteProvider);

module.exports = router;