/**
 * @swagger
 * tags:
 *   name: Task
 *   description: Task management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     PostTaskBody:
 *       type: object
 *       required:
 *         - title
 *         - taskType
 *         - relatedToId
 *         - assignId
 *         - dueDate
 *         - priority
 *         - status
 *       properties:
 *         assignId:
 *           type: string
 *           example: "c8f7d3a4-1b29-4c92-9e25-62ef3cd9a4b3"
 *           description: ID of the user to whom the task is assigned
 *         relatedToId:
 *           type: string
 *           example: "f3b1e7d9-6c44-4ad0-ae33-91b8d0f7c9a1"
 *           description: ID of the related entity (Lead/Contact/Deal/etc.)
 *         title:
 *           type: string
 *           maxLength: 255
 *           example: "Follow up call with client"
 *           description: Task title
 *         taskType:
 *           type: string
 *           example: "CALL"
 *           description: Type of the task
 *           enum:
 *             - CALL
 *             - EMAIL
 *             - MEETING
 *             - ADMINISTRATIVE
 *             - FOLLOWUP
 *         description:
 *           type: string
 *           example: "Discuss renewal and upsell options"
 *           description: Detailed description of the task
 *         status:
 *           type: string
 *           description: Task status
 *           enum:
 *             - NOT_STARTED
 *             - IN_PROGRESS
 *             - COMPLETED
 *             - DEFERRED
 *             - WAITING
 *             - CANCELLED
 *           example: "NOT_STARTED"
 *         priority:
 *           type: string
 *           description: Task priority
 *           enum:
 *             - HIGH
 *             - MEDIUM
 *             - LOW
 *           example: "HIGH"
 *         dueDate:
 *           type: string
 *           format: date
 *           example: "2025-01-31"
 *           description: Due date of the task (dd-mm-yyyy in UI)
 *         reminderDate:
 *           type: string
 *           format: date
 *           nullable: true
 *           example: "2025-01-30"
 *           description: Optional reminder date
 *
 *     UpdateTaskBody:
 *       type: object
 *       properties:
 *         assignId:
 *           type: string
 *           description: ID of the user to whom the task is assigned
 *           example: "c8f7d3a4-1b29-4c92-9e25-62ef3cd9a4b3"
 *         relatedToId:
 *           type: string
 *           description: ID of the related entity
 *           example: "f3b1e7d9-6c44-4ad0-ae33-91b8d0f7c9a1"
 *         title:
 *           type: string
 *           description: Task title
 *         
 *         taskType:
 *           type: string
 *           example: "CALL"
 *           description: Type of the task
 *           enum:
 *             - CALL
 *             - EMAIL
 *             - MEETING
 *             - ADMINISTRATIVE
 *             - FOLLOWUP
 *         description:
 *           type: string
 *           example: "Discuss renewal and upsell options"
 *           description: Detailed description of the task
 *         status:
 *           type: string
 *           description: Task status
 *           enum:
 *             - NOT_STARTED
 *             - IN_PROGRESS
 *             - COMPLETED
 *             - DEFERRED
 *             - WAITING
 *             - CANCELLED
 *           example: "NOT_STARTED"
 *         priority:
 *           type: string
 *           description: Task priority
 *           enum:
 *             - HIGH
 *             - MEDIUM
 *             - LOW
 *           example: "HIGH"
 *         dueDate:
 *           type: string
 *           format: date
 *           description: Due date of the task
 *         reminderDate:
 *           type: string
 *           format: date
 *           nullable: true
 *           description: Optional reminder date
 *
 *     Task:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "task_789"
 *         assignId:
 *           type: string
 *         relatedToId:
 *           type: string
 *         title:
 *           type: string
 *         taskType:
 *           type: string
 *         description:
 *           type: string
 *         status:
 *           type: string
 *         priority:
 *           type: string
 *         dueDate:
 *           type: string
 *           format: date
 *         reminderDate:
 *           type: string
 *           format: date
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-01-03T13:12:01Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-01-04T13:16:01Z"
 *
 *     TaskListResponse:
 *       type: object
 *       properties:
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Task'
 *         total:
 *           type: integer
 *           example: 10
 *
 *     TaskResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Task created successfully
 *         data:
 *           $ref: '#/components/schemas/Task'
 */

/**
 * @swagger
 * /api/task:
 *   post:
 *     summary: Create Task
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PostTaskBody'
 *     responses:
 *       200:
 *         description: Task created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskResponse'
 */

/**
 * @swagger
 * /api/task:
 *   get:
 *     summary: List Tasks
 *     tags: [Task]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter by task title or description (partial match)
 *
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum:
 *             - NOT_STARTED
 *             - IN_PROGRESS
 *             - COMPLETED
 *             - DEFERRED
 *             - WAITING
 *             - CANCELLED
 *         required: false
 *         description: Filter by task status
 *
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum:
 *             - HIGH
 *             - MEDIUM
 *             - LOW
 *         required: false
 *         description: Filter by task priority
 *
 *       - in: query
 *         name: taskType
 *         schema:
 *           type: string
 *           enum:
 *             - CALL
 *             - EMAIL
 *             - MEETING
 *             - ADMINISTRATIVE
 *             - FOLLOWUP
 *         required: false
 *         description: Filter by task taskType
 *
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         required: false
 *         description: Page number for pagination
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         required: false
 *         description: Page size for pagination
 *
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskListResponse'
 */

/**
 * @swagger
 * /api/task/{id}:
 *   get:
 *     summary: Get Task by ID
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskResponse'
 */

/**
 * @swagger
 * /api/task/{id}:
 *   patch:
 *     summary: Update Task
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Task ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTaskBody'
 *     responses:
 *       200:
 *         description: Task updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskResponse'
 */

/**
 * @swagger
 * /api/task/{id}:
 *   delete:
 *     summary: Delete Task
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Task deleted successfully
 */
