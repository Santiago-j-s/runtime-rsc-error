import express from "express";
import { renderRequest } from "@parcel/rsc/node";
import { Page } from "./Page";

// Create an Express app and serve the dist folder.
const app = express();
app.use("/client", express.static("dist/client"));

// Create a route for the home page.
app.get("/", async (req, res) => {
  await renderRequest(req, res, <Page />, { component: Page });
});

app.listen(3000);
