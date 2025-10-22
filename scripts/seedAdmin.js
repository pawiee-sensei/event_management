// /scripts/seedAdmin.js
import bcrypt from "bcryptjs";
import pool from "../config/db.js";

const admin = {
  name: "Super Admin",
  email: "admin@site.com",
  password: "Admin123!", // change after first login
  role: "admin"
};

async function run() {
  try {
    const hashed = await bcrypt.hash(admin.password, 12);
    const [rows] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [admin.email]
    );
    if (rows.length) {
      console.log("Admin already exists:", admin.email);
      process.exit(0);
    }

    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [admin.name, admin.email, hashed, admin.role]
    );
    console.log("✅ Super Admin created:", admin.email);
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

run();
