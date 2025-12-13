import { Router } from "express";
const role = Router();
import roleController from "../../controllers/role.controller";

role.get('/roleDropdown', roleController.findManyForDropdown);

role.get('/permissionDropdown', roleController.permissionDropdown);

role.post('/', roleController.create)

role.get('/:id', roleController.findOne);

role.get('/', roleController.findMany);

role.patch('/:id', roleController.update);

role.delete('/:id', roleController.delete);



export default role;