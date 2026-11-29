import express from "express";
import cors from "cors";
// import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
// import jwt from "jsonwebtoken";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";


dotenv.config({});



const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://job-portal-self-seven.vercel.app",
    "https://job-portal-rce9.onrender.com"
  ],
  credentials: true,
};

app.use(cors(corsOptions));

const PORT = process.env.PORT || 4004; 


app.get("/", (req, res) => res.status(200).json({ message: "API is running" }));

app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

app.listen(PORT,  () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});

