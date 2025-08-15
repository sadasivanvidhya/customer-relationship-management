const CaseModel = require('../models/Case');

const listCases = async (req, res) => {
  const cases = await CaseModel.find().populate('customer').populate('assignedTo', 'username email').sort({ createdAt: -1 });
  res.json(cases);
};

const getCase = async (req, res) => {
  const c = await CaseModel.findById(req.params.id).populate('customer').populate('assignedTo', 'username email');
  if (!c) return res.status(404).json({ message: 'Case not found' });
  res.json(c);
};

const createCase = async (req, res) => {
  const payload = req.validatedBody;
  const c = await CaseModel.create(payload);
  res.status(201).json(c);
};

const updateCase = async (req, res) => {
  const payload = req.validatedBody;
  const c = await CaseModel.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!c) return res.status(404).json({ message: 'Case not found' });
  res.json(c);
};

const deleteCase = async (req, res) => {
  const c = await CaseModel.findByIdAndDelete(req.params.id);
  if (!c) return res.status(404).json({ message: 'Case not found' });
  res.json({ message: 'Case deleted' });
};

module.exports = { listCases, getCase, createCase, updateCase, deleteCase };
