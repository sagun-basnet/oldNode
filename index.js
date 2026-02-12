import express, { json } from "express";
import cors from "cors";
import userRoute from "./router/userRoute.js";

const app = express();

const port = 5555;

app.use(json());
app.use(cors());

app.use("/", userRoute); //http://localhost:5555/user

app.listen(port, () => {
  console.log(`Server is started at http://localhost:${port}`);
});
