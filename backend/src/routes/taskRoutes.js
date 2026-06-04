const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/taskController');
const { taskValidationRules, validate } = require('../middleware/validation');

router.get('/', ctrl.getAllTasks);
router.get('/stats', ctrl.getStats);
router.get('/export', ctrl.exportCSV);
router.get('/:id', ctrl.getTaskById);
router.post('/', taskValidationRules, validate, ctrl.createTask);
router.put('/:id', taskValidationRules, validate, ctrl.updateTask);
router.delete('/bulk', ctrl.bulkDeleteTasks);
router.delete('/:id', ctrl.deleteTask);

module.exports = router;
