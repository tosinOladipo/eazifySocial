import express from "express";
import "dotenv/config"
import http from "http"
import bodyParser from "body-parser"
import cookieParser from "cookie-parser"
import compression from "compression"
import cors from "cors"
import routes from "./router";
import { serve } from "inngest/express";
import { inngest } from "./inngest/client";
import { generateBrandInfo } from "./inngest/functions/brandInfo.inngest";


const app = express()

app.use(cors({
    origin: process.env.APP_ORIGIN,
    credentials: true
}));

app.use(compression())
app.use(cookieParser())
app.use(bodyParser.json())

// Register middleware first
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const server = http.createServer(app)

server.listen(8080, () => {
    console.log(`Server is runnning on http://localhost:${process.env.PORT}`)
})

app.use('/api', routes());

app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [generateBrandInfo],
  })
);