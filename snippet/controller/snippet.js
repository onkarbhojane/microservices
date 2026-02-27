import { snippets } from "../database/index.js";
import { randomBytes } from "crypto";

export const createSnippet = (req, res) => {
  const id = randomBytes(4).toString("hex");

  const { title, description, code } = req.body;
  snippets[id] = { id, title, description, code };
  res.status(201).json(snippets[id]);
};


export const getSnippet = (req, res) => {
    res.status(200).json(snippets);
};
