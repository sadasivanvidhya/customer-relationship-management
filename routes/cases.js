const express = require('express');
const Joi = require('joi');
const validate = require('../middleware/validateMiddleware');
const { listCases, getCase, createCase, updateCase, deleteCase } = require('../controllers/caseController');

const router = express.Router();

const caseSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow('', null),
  customer: Joi.string().required(),
  assignedTo: Joi.string().allow('', null),
  priority: Joi.string().valid('low','medium','high').optional(),
  status: Joi.string().valid('open','in_progress','resolved','closed').optional()
});

router.get('/', listCases);
router.get('/:id', getCase);
router.post('/', validate(caseSchema), createCase);
router.patch('/:id', validate(caseSchema), updateCase);
router.delete('/:id', deleteCase);

module.exports = router;
