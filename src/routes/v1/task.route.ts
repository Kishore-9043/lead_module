import { Router } from "express";
const task = Router();
import taskController from "../../controllers/task.controller";


task.post('/', taskController.create)

task.get('/:id', taskController.findOne);

task.get('/', taskController.findMany);

task.patch('/:id', taskController.update);

task.delete('/:id', taskController.delete);



export default task;