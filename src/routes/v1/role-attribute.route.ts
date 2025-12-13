import { Router } from "express";
const roleAttribute = Router();
import roleAttributeController from "../../controllers/role-attribute.controller";


roleAttribute.post('/', roleAttributeController.create)

roleAttribute.get('/', roleAttributeController.findMany);

roleAttribute.get('/:id', roleAttributeController.findOne);

roleAttribute.patch('/:id', roleAttributeController.update);

roleAttribute.delete('/:id', roleAttributeController.delete);


export default roleAttribute;