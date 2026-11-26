
import db from '../config/database.js';

const User = {
    // CREATE NEW STUDENT
    async create(userData) {
        const { full_name, email, password } = userData;

        const sql = `
            INSERT INTO users (full_name, email, password)
            VALUES (?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            full_name,
            email,
            password
        ]);

        return result.insertId;
    },

    // FIND USER BY EMAIL
    async findByEmail(email) {
        const sql = `
            SELECT *
            FROM users
            WHERE email = ?
            LIMIT 1
        `;

        const [rows] = await db.execute(sql, [email]);

        return rows[0] || null;
    },

    // FIND USER BY ID
    async findById(userId) {
        const sql = `
            SELECT
                user_id,
                full_name,
                email,
                role,
                status,
                created_at
            FROM users
            WHERE user_id = ?
            LIMIT 1
        `;

        const [rows] = await db.execute(sql, [userId]);

        return rows[0] || null;
    }
};

// DEFAULT EXPORT
export default User;
