import { Router } from "express";
const inventory = Router();
import inventoryController from "../../controllers/inventory.controller";


inventory.post('/', inventoryController.create)

inventory.get('/:id', inventoryController.findOne);

inventory.get('/', inventoryController.findMany);

inventory.patch('/:id', inventoryController.update);

inventory.delete('/:id', inventoryController.delete);



export default inventory;