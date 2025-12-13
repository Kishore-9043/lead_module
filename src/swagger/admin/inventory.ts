/**
 * @swagger
 * tags:
 *   name: Inventory
 *   description: Inventory management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     InventoryCategoryItem:
 *       type: object
 *       required:
 *         - lead_type
 *         - base_price
 *         - special_price
 *         - difference
 *       properties:
 *         lead_type:
 *           type: string
 *           example: "Lead A"
 *         base_price:
 *           type: string
 *           example: "100"
 *         special_price:
 *           type: string
 *           example: "90"
 *         difference:
 *           type: string
 *           example: "10"
 *
 *     CreateInventoryBody:
 *       type: object
 *       required:
 *         - product_id
 *         - batch_id
 *         - unit_price
 *         - product_category
 *         - quantity
 *         - price_type
 *         - stock_value
 *         - stock_status
 *         - notes
 *         - manufacture_date
 *         - expiry_date
 *       properties:
 *         product_id:
 *           type: string
 *           example: "Paracetamol"
 *         batch_id:
 *           type: string
 *           example: "BATCH-001"
 *         unit_price:
 *           type: string
 *           example: "50"
 *         product_category:
 *           type: string
 *           example: "Tablets"
 *         quantity:
 *           type: string
 *           example: "200"
 *         price_type:
 *           type: string
 *           example: "Retail"
 *         stock_value:
 *           type: string
 *           example: "10000"
 *         stock_status:
 *           type: string
 *           example: "In Stock"
 *         notes:
 *           type: string
 *           example: "Handle with care"
 *         manufacture_date:
 *           type: string
 *           format: date
 *           example: "2024-01-01"
 *         expiry_date:
 *           type: string
 *           format: date
 *           example: "2026-01-01"
 *         Category:
 *           type: array
 *           description: List of inventory category items
 *           items:
 *             $ref: '#/components/schemas/InventoryCategoryItem'
 *
 *     UpdateInventoryBody:
 *       type: object
 *       properties:
 *         product_id:
 *           type: string
 *           example: "Paracetamol Updated"
 *         batch_id:
 *           type: string
 *           example: "BATCH-001"
 *         unit_price:
 *           type: string
 *           example: "55"
 *         product_category:
 *           type: string
 *           example: "Tablets"
 *         quantity:
 *           type: string
 *           example: "250"
 *         price_type:
 *           type: string
 *           example: "Wholesale"
 *         stock_value:
 *           type: string
 *           example: "11000"
 *         stock_status:
 *           type: string
 *           example: "Low Stock"
 *         notes:
 *           type: string
 *           example: "Updated notes"
 *         manufacture_date:
 *           type: string
 *           format: date
 *           example: "2024-02-01"
 *         expiry_date:
 *           type: string
 *           format: date
 *           example: "2026-02-01"
 *         Category:
 *           type: array
 *           description: (Optional) Replace or update categories
 *           items:
 *             $ref: '#/components/schemas/InventoryCategoryItem'
 *
 *     Inventory:
 *       allOf:
 *         - $ref: '#/components/schemas/CreateInventoryBody'
 *         - type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *               example: "7c9e6679-7425-40de-944b-e07fc1f90ae7"
 *             created_at:
 *               type: string
 *               format: date-time
 *             updated_at:
 *               type: string
 *               format: date-time
 *
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: "Something went wrong"
 */

/**
 * @swagger
 * /api/inventory:
 *   post:
 *     summary: Create a new inventory with categories
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateInventoryBody'
 *     responses:
 *       201:
 *         description: Inventory created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Inventory'
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/inventory:
 *   get:
 *     summary: Get all inventory records
 *     tags: [Inventory]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter by role search (partial match)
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
 *         description: List of inventory records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Inventory'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/inventory/{id}:
 *   get:
 *     summary: Get inventory by ID
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Inventory ID
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Inventory found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Inventory'
 *       404:
 *         description: Inventory not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/inventory/{id}:
 *   patch:
 *     summary: Update an existing inventory
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Inventory ID
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateInventoryBody'
 *     responses:
 *       200:
 *         description: Inventory updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Inventory'
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Inventory not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/inventory/{id}:
 *   delete:
 *     summary: Delete an inventory
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Inventory ID
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Inventory deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Inventory deleted successfully"
 *       404:
 *         description: Inventory not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
