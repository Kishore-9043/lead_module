/**
 * @swagger
 * tags:
 *   - name: Settings / User Management
 *     description: Manage system users
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     UserRole:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: d63e8b43-9b4f-4da1-9cd0-84aa6a07e4b0
 *         user_id:
 *           type: string
 *           example: 9c49649b-c93b-4e84-9f2e-aab89cdccc40
 *         role_id:
 *           type: string
 *           example: 744006ae-c14a-4de7-afee-6c9d9e300e57
 *         role:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *               example: 744006ae-c14a-4de7-afee-6c9d9e300e57
 *             name:
 *               type: string
 *               example: Admin
 * 
 *     UserItem:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: 9c49649b-c93b-4e84-9f2e-aab89cdccc40
 *         name:
 *           type: string
 *           example: Prasanna
 *         email:
 *           type: string
 *           example: prasanna@example.com
 *         department:
 *           type: string
 *           example: IT
 *         phone:
 *           type: string
 *           example: 9876543210
 *         last_Login:
 *           type: string
 *           example: "2025-12-07T09:59:46.000Z"
 *         is_active:
 *           type: boolean
 *           example: true
 *         is_deleted:
 *           type: boolean
 *           example: false
 *         userRoles:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/UserRole'
 *
 *     UserListPageMeta:
 *       type: object
 *       properties:
 *         page:
 *           type: integer
 *           example: 1
 *         pageCount:
 *           type: integer
 *           example: 1
 *         nextPage:
 *           type: integer
 *           nullable: true
 *           example: null
 *         pageSize:
 *           type: integer
 *           example: 10
 *         total:
 *           type: integer
 *           example: 3
 *
 *     UserListResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Success
 *         data:
 *           type: object
 *           properties:
 *             results:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserItem'
 *             total:
 *               type: integer
 *               example: 3
 *             pageMeta:
 *               $ref: '#/components/schemas/UserListPageMeta'
 */

/**
 * @swagger
 * /api/user:
 *   get:
 *     summary: List system users
 *     tags: [Settings / User Management]
 *     description: Fetch paginated user list with role information.
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         required: false
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         required: false
 *         description: Number of records per page
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         required: false
 *         description: Search users by name or email
 *     responses:
 *       200:
 *         description: User list fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserListResponse'
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * tags:
 *   - name: Settings / User Management
 *     description: User management operations
 */

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     BearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 *   schemas:
 *     AddUserRequest:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - department
 *         - phone
 *         - role_id
 *       properties:
 *         name:
 *           type: string
 *           example: Prasanna
 *         email:
 *           type: string
 *           example: prasanna@testing.com
 *         department:
 *           type: string
 *           example: IT
 *         phone:
 *           type: string
 *           example: 9876543210
 *         role_id:
 *           type: string
 *           example: 744006ae-c14a-4de7-afee-6c9d9e300e57
 *
 *     AddUserResponseData:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: dac54752-2f73-4c66-aac4-1ef7d3e3ce06
 *         is_active:
 *           type: boolean
 *           example: true
 *         is_deleted:
 *           type: boolean
 *           example: false
 *         name:
 *           type: string
 *           example: Prasanna
 *         email:
 *           type: string
 *           example: prasanna@testing.com
 *         department:
 *           type: string
 *           example: IT
 *         phone:
 *           type: string
 *           example: 9876543210
 *         password:
 *           type: string
 *           example: NiANqQHwxw
 *           description: Auto-generated temporary password sent to the user
 *
 *     AddUserResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Success
 *         data:
 *           $ref: '#/components/schemas/AddUserResponseData'
 */


/**
 * @swagger
 * /api/user/add:
 *   post:
 *     summary: Create a new system user
 *     tags: [Settings / User Management]
 *     description: Creates a new user and assigns a role. System generates a temporary password.
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AddUserRequest'
 *     responses:
 *       200:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AddUserResponse'
 *       400:
 *         description: Validation error or missing required field
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       409:
 *         description: User already exists
 *       500:
 *         description: Server error
 */
