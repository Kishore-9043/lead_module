import { Router } from "express";
const product = Router();
import productController from "../../controllers/product.controller";


product.post('/', productController.create)

product.get('/:id', productController.findOne);

product.get('/', productController.findMany);

product.patch('/:id', productController.update);

product.delete('/:id', productController.delete);



export default product;