import express from "express";
import { addEmployee, getEmployees, loginEmployee } from "../controllers/employee.controller.js";

const router = express.Router();

router.post("/signup", addEmployee);     // employee create
router.post("/login", loginEmployee);    // employee login
router.get("/", getEmployees);           // get all employees

export default router;
