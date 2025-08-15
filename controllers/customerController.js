const Customer = require('../models/Customer');

const listCustomers = async (req, res) => {
  const customers = await Customer.find().sort({ createdAt: -1 });
  res.json(customers);
};

const getCustomer = async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json(customer);
};

const createCustomer = async (req, res) => {
  const body = req.validatedBody;
  const customer = await Customer.create(body);
  res.status(201).json(customer);
};

const updateCustomer = async (req, res) => {
  const body = req.validatedBody;
  const customer = await Customer.findByIdAndUpdate(req.params.id, body, { new: true });
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json(customer);
};

const deleteCustomer = async (req, res) => {
  const customer = await Customer.findByIdAndDelete(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json({ message: 'Customer deleted' });
};

module.exports = {
  listCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer
};
