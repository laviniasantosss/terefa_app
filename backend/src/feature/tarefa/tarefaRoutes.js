import { Router } from "express";
import { criartarefa } from "./tarefaController.js"

const router = Router();

router.post("/", criartarefa);

export default Router;