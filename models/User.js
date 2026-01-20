const pool = require('../config/database');

class User {
    static async getAll() {
        const [rows] = await pool.query('SELECT * FROM users ORDER BY id DESC');
        return rows;
    }

    static async getById(id) {
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(userData) {
        const { name, email, phone } = userData;
        const [result] = await pool.query(
            'INSERT INTO users (name, email, phone) VALUES (?, ?, ?)',
            [name, email, phone]
        );
        return { id: result.insertId, name, email, phone };
    }

    static async update(id, userData) {
        const { name, email, phone } = userData;
        await pool.query(
            'UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?',
            [name, email, phone, id]
        );
        return { id, name, email, phone };
    }

    static async delete(id) {
        await pool.query('DELETE FROM users WHERE id = ?', [id]);
        return { id };
    }
}

module.exports = User;
