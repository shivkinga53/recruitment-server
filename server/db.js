import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pg from "pg";
const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pool = new Pool({
	user: process.env.DB_USER,
	host: process.env.DB_HOST,
	database: process.env.DB_DATABASE,
	password: process.env.DB_PASSWORD,
	port: process.env.DB_PORT,
});

// Force connection and run schema once (remove/replace this block in production)
(async () => {
	try {
		// Dummy query to establish connection
		await pool.query("SELECT 1");

		// Explicitly check and create extension if missing
		const extCheck = await pool.query(
			"SELECT 1 FROM pg_extension WHERE extname = 'uuid-ossp'"
		);
		if (extCheck.rowCount === 0) {
			await pool.query('CREATE EXTENSION "uuid-ossp"');
			console.log("UUID extension created");
		} else {
			// console.log("UUID extension already exists");
		}

		// Check if core table exists (skip schema if already set up)
		const tableCheck = await pool.query(
			"SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users');"
		);
		if (tableCheck.rows[0].exists) {
			// console.log("Schema already exists, skipping");
		} else {
			// Run the rest of schema
			const sqlPath = path.join(__dirname, "database.sql");
			const sql = fs.readFileSync(sqlPath, "utf8");
			await pool.query(sql);
			console.log("Schema executed successfully");
		}

		console.log("Database connected and ready");
	} catch (err) {
		console.error("Initialization failed:", err);
	}
})();

export default {
	query: (text, params) => pool.query(text, params),
};
