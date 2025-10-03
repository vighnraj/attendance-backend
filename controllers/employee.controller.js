import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";

// ✅ Add Employee (with password)
export const addEmployee = async (req, res) => {
  try {
    const { full_name, email, password, department } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ success: false, message: "Full name, email and password are required" });
    }

    const [existing] = await pool.query("SELECT id FROM employees WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: "Employee already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      "INSERT INTO employees (full_name, email, password, department) VALUES (?, ?, ?, ?)",
      [full_name, email, hashedPassword, department || null]
    );

    res.status(201).json({ success: true, message: "Employee added successfully", employeeId: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Employee Login
export const loginEmployee = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and Password are required" });
    }

    const [rows] = await pool.query("SELECT * FROM employees WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const employee = rows[0];

    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    res.json({ success: true, message: "Login successful", employeeId: employee.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
