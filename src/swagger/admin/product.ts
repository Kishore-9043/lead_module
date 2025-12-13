/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Product management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     PostProductBody:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           example: Admin
 *           description: Product name
 *         description:
 *           type: string
 *           example: Full access to all resources
 *           description: Product description
 *         category:
 *           type: string
 *           example: Updated category
 *           description: Product category
 *     UpdateProductBody:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: Admin
 *           description: Product name
 *         description:
 *           type: string
 *           example: Updated description
 *           description: Product description
 *         category:
 *           type: string
 *           example: Updated category
 *           description: Product category
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Admin
 *         description:
 *           type: string
 *           example: Full access to all resources
 *         category:
 *           type: string
 *           example: Full access to all resources
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: 2024-01-03T13:12:01Z
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: 2024-01-04T13:16:01Z
 *     ProductListResponse:
 *       type: object
 *       properties:
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Product'
 *         total:
 *           type: integer
 *           example: 10
 *     ProductResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Product created successfully
 *         data:
 *           $ref: '#/components/schemas/Product'
 */

/**
 * @swagger
 * /api/product:
 *   post:
 *     summary: Add Product
 *     tags: [Product]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PostProductBody'
 *     responses:
 *       200:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 */

/**
 * @swagger
 * /api/product:
 *   get:
 *     summary: List Products
 *     tags: [Product]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter by product search (partial match)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         required: false
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         required: false
 *         description: Page size for pagination
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductListResponse'
 */

/**
 * @swagger
 * /api/product/{id}:
 *   get:
 *     summary: Get Product by ID
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 */

/**
 * @swagger
 * /api/product/{id}:
 *   patch:
 *     summary: Update Product
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProductBody'
 *     responses:
 *       200:
 *         description: Product updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 */

/**
 * @swagger
 * /api/product/{id}:
 *   delete:
 *     summary: Delete Product
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Product deleted successfully
 */
