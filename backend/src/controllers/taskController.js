const TaskModel = require('../models/taskModel');

const taskController = {
  async getAllTasks(req, res, next) {
    try {
      const { page = 1, limit = 10, status, priority, search } = req.query;
      const result = await TaskModel.getAll({
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        status,
        priority,
        search,
      });
      res.json({
        success: true,
        data: result.tasks,
        pagination: {
          total: result.total,
          page: result.page,
          limit: result.limit,
          totalPages: result.totalPages,
        },
      });
    } catch (err) {
      next(err);
    }
  },

  async getTaskById(req, res, next) {
    try {
      const task = await TaskModel.getById(req.params.id);
      if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      res.json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  },

  async createTask(req, res, next) {
    try {
      const task = await TaskModel.create(req.body);
      res.status(201).json({ success: true, data: task, message: 'Task created' });
    } catch (err) {
      next(err);
    }
  },

  async updateTask(req, res, next) {
    try {
      const task = await TaskModel.update(req.params.id, req.body);
      if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      res.json({ success: true, data: task, message: 'Task updated' });
    } catch (err) {
      next(err);
    }
  },

  async deleteTask(req, res, next) {
    try {
      const task = await TaskModel.delete(req.params.id);
      if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      res.json({ success: true, message: 'Task deleted' });
    } catch (err) {
      next(err);
    }
  },

  async bulkDeleteTasks(req, res, next) {
    try {
      const { ids } = req.body;
      if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ success: false, message: 'Please provide task IDs' });
      }
      const deleted = await TaskModel.bulkDelete(ids);
      res.json({ success: true, message: `${deleted.length} tasks deleted` });
    } catch (err) {
      next(err);
    }
  },

  async getStats(req, res, next) {
    try {
      const stats = await TaskModel.getStats();
      res.json({ success: true, data: stats });
    } catch (err) {
      next(err);
    }
  },

  async exportCSV(req, res, next) {
    try {
      const { status, priority, search } = req.query;
      const tasks = await TaskModel.getAllForExport({ status, priority, search });

      let csv = 'ID,Title,Description,Status,Priority,Due Date,Created At\n';
      tasks.forEach((t) => {
        const due = t.due_date ? new Date(t.due_date).toLocaleDateString() : '';
        const created = new Date(t.created_at).toLocaleDateString();
        csv += `${t.id},"${t.title}","${t.description}",${t.status},${t.priority},${due},${created}\n`;
      });

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=tasks.csv');
      res.send(csv);
    } catch (err) {
      next(err);
    }
  },
};

module.exports = taskController;
