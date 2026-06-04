const pool = require('../config/database');

const TaskModel = {
  async getAll({ page = 1, limit = 10, status, priority, search }) {
    const offset = (page - 1) * limit;
    const params = [];
    const conditions = [];
    if (status) {
      params.push(status);
      conditions.push(`status = $${params.length}`);
    }
    if (priority) {
      params.push(priority);
      conditions.push(`priority = $${params.length}`);
    }
    if (search) {
      params.push(`%${search}%`);
      conditions.push(`title ILIKE $${params.length}`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const countResult = await pool.query(`SELECT COUNT(*) FROM tasks ${where}`, params);
    const total = parseInt(countResult.rows[0].count, 10);

    const limitIndex = params.length + 1;
    const offsetIndex = params.length + 2;
    params.push(limit, offset);

    const dataResult = await pool.query(
      `SELECT * FROM tasks ${where} ORDER BY created_at DESC LIMIT $${limitIndex} OFFSET $${offsetIndex}`,
      params
    );
    return {
      tasks: dataResult.rows,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    };
  },

  async getById(id) {
    const { rows } = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    return rows[0] || null;
  },
  async create({ title, description, status, priority, due_date }) {
    const { rows } = await pool.query(
      `INSERT INTO tasks (title, description, status, priority, due_date)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [title, description, status, priority, due_date || null]
    );
    return rows[0];
  },

  async update(id, { title, description, status, priority, due_date }) {
    const { rows } = await pool.query(
      `UPDATE tasks
       SET title = $1, description = $2, status = $3, priority = $4, due_date = $5, updated_at = NOW()
       WHERE id = $6 RETURNING *`,
      [title, description, status, priority, due_date || null, id]
    );
    return rows[0] || null;
  },
  async delete(id) {
    const { rows } = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);
    return rows[0] || null;
  },

  async bulkDelete(ids) {
    const { rows } = await pool.query(
      'DELETE FROM tasks WHERE id = ANY($1::int[]) RETURNING *', [ids]
    );
    return rows;
  },

  async getStats() {
    const { rows } = await pool.query(`
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'Pending') AS pending,
        COUNT(*) FILTER (WHERE status = 'In Progress') AS in_progress,
        COUNT(*) FILTER (WHERE status = 'Completed') AS completed
      FROM tasks
    `);
    return rows[0];
  },

  async getAllForExport({ status, priority, search }) {
    const conditions = [];
    const params = [];
    if (status) {
      params.push(status);
      conditions.push(`status = $${params.length}`);
    }
    if (priority) {
      params.push(priority);
      conditions.push(`priority = $${params.length}`);
    }
    if (search) {
      params.push(`%${search}%`);
      conditions.push(`title ILIKE $${params.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query(
      `SELECT * FROM tasks ${where} ORDER BY created_at DESC`,
      params
    );
    return rows;
  },
};

module.exports = TaskModel;
