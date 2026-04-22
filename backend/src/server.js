import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB  from "./config/db.js";
import dns from "node:dns";
import authRouter from "./routes/auth.js";
import usersRouter from "./routes/users.js";
import departmentsRouter from "./routes/departments.js";
import employeeRouter from "./routes/employee.js";


//Se fuerza DNS de google para evitar error ECONNREFUSED en localhost. Se usa solo para localhost, en producción no es necesario.
if (process.env.NODE_ENV !== "production") {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
}
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRouter);
app.use("/users", usersRouter);
app.use("/departments", departmentsRouter);
app.use("/employees", employeeRouter);


//test route
app.get("/", (req, res) => {
  res.status(200).send("API is running");
});

// Connect to the database and start the server
const PORT = process.env.PORT || 3000;
await connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to the database:", error);
  });