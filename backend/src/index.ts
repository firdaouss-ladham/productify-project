import express from "express";
import cors from "cors";
import { ENV } from "./config/env";
import { clerkMiddleware } from '@clerk/express'

const app = express();

app.use(cors({origin:ENV.FRONTEND_URL})); // Enable CORS for requests from the frontend (adjust the origin as needed)
app.use(clerkMiddleware()); //auth object will be attached to the request object, which can be used to access the authenticated user's information in your route handlers.
app.use(express.json()); // Middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded request bodies



app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the backend of the PERN stack project!",
    endpoints: {
      // Define your endpoints here
      users: "api/users",
      products: "api/products",
      comments: "api/comments",
    },
  });
});

app.listen(ENV.PORT, () => {
  console.log(`Server up and running on port ${ENV.PORT}`);
});


