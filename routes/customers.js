const express = require('express');
const Joi = require('joi');
const validate = require('../middleware/validateMiddleware');
const { listCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer } = require('../controllers/customerController');

const router = express.Router();

const customerSchema = Joi.object({
  name: Joi.string().required(),
  contactInfo: Joi.object({
    email: Joi.string().email().allow('', null),
    phone: Joi.string().allow('', null),
    address: Joi.string().allow('', null)
  }).optional(),
  status: Joi.string().valid('active','inactive','lead').optional(),
  notes: Joi.string().allow('', null)
});

router.get('/', listCustomers);
router.get('/:id', getCustomer);
router.post('/', validate(customerSchema), createCustomer);
router.patch('/:id', validate(customerSchema), updateCustomer);
router.delete('/:id', deleteCustomer);

module.exports = router;
