import "dotenv/config";

import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";
import documentRoutes from "./routes/doucment/routes.js";
import authRoutes from "./routes/auth/routes.js";
import usersRoutes from "./routes/user/routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { typeDefs } from "./graphql/schema.js";
import { resolvers } from "./graphql/resolvers.js";

import { verifyToken } from "./middleware/auth.js";

const app = express();
app.use(
  cors({
    origin: [process.env.APP_URL, "http://localhost:3001"],
    credentials: true,
  })
);

app.disable("x-powered-by");
app.use(cookieParser());
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("combined"));
}

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);
app.use("/api/document", documentRoutes);
app.use("/api/user", usersRoutes);

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

await server.start();
app.use(verifyToken);
app.use(
  "/graphql",
  expressMiddleware(server, {
    context: async ({ req, res }) => ({ req, res }),
  })
);

export default app;
