const express = require("express");
const controller = require("../controllers/todoController");

const router = express.Router();

router.get("/", controller.listTodos);
router.get("/:id", controller.getTodo);
router.post("/", controller.createTodo);
router.put("/:id", controller.updateTodo);
router.delete("/:id", controller.removeTodo);

module.exports = router;
