/**
 * @swagger
 * tags:
 *   name: User
 *   description: User authentication APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     LoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           example: prasanna@example.com
 *           description: Registered user email
 *         password:
 *           type: string
 *           example: mFmmyDWlOM
 *           description: User password
 * 
 *     LoginPermissions:
 *       type: object
 *       example:
 *         Lead:
 *           - assign_to_db
 *           - add
 *           - view
 *           - list
 *         Settings:
 *           - user_management
 *           - roles_permissions
 *           - profile
 *           - add_user
 * 
 *     LoginResponseData:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: 9c49649b-c93b-4e84-9f2e-aab89cdccc40
 *         token:
 *           type: string
 *           example: >-
 *             Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0aW1lIjoiU3VuIERlY...
 *         role:
 *           type: string
 *           example: Admin
 *         permissions:
 *           $ref: '#/components/schemas/LoginPermissions'
 *         otp:
 *           type: integer
 *           example: 980632
 *
 *     LoginResponse:
 *       type: object
 *       properties:
 *         status:
 *           type: integer
 *           example: 200
 *         message:
 *           type: string
 *           example: Logged in successfully
 *         data:
 *           $ref: '#/components/schemas/LoginResponseData'
 */

/**
 * @swagger
 * /api/user/login:
 *   post:
 *     summary: User login
 *     description: Authenticates user using email & password and returns access token + permissions.
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         description: Invalid credentials or missing fields
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/user/verifyOtp:
 *   post:
 *     summary: Verify login OTP
 *     description: Validates OTP for login authentication.
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VerifyOtpRequest'
 *     responses:
 *       200:
 *         description: OTP validation response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/VerifyOtpResponse'
 *       400:
 *         description: Invalid OTP or expired
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * components:
 *   schemas:
 *     ForgotPasswordOTPRequest:
 *       type: object
 *       required:
 *         - email
 *       properties:
 *         email:
 *           type: string
 *           example: prasanna@example.com
 *           description: Registered email to send OTP
 *
 *     ForgotPasswordOTPResponseData:
 *       type: object
 *       properties:
 *         otp:
 *           type: integer
 *           example: 559658
 *           description: OTP sent to email
 *
 *     ForgotPasswordOTPResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Success
 *         data:
 *           $ref: '#/components/schemas/ForgotPasswordOTPResponseData'
 */

/**
 * @swagger
 * /api/user/sendForgotPwdOTP:
 *   post:
 *     summary: Send OTP for Forgot Password
 *     description: Sends OTP to the user's registered email for password reset process.
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ForgotPasswordOTPRequest'
 *     responses:
 *       200:
 *         description: OTP sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ForgotPasswordOTPResponse'
 *       400:
 *         description: Invalid request or missing email
 *       404:
 *         description: Email not found in system
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ResetPasswordRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           example: prasanna@example.com
 *           description: Registered user email
 *         password:
 *           type: string
 *           example: mFmmyDWlOM
 *           description: New password to set for the account
 *
 *     ResetPasswordResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Success
 *         data:
 *           type: string
 *           example: Password reset successfully
 */

/**
 * @swagger
 * /api/user/resetPassword:
 *   post:
 *     summary: Reset user password
 *     description: Resets user password after OTP verification.
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ResetPasswordRequest'
 *     responses:
 *       200:
 *         description: Password reset successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ResetPasswordResponse'
 *       400:
 *         description: Invalid password or missing data
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /api/role/roleDropdown:
 *   get:
 *     summary: Get Role Dropdown List
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully fetched role dropdown list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Success"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "744006ae-c14a-4de7-afee-6c9d9e300e57"
 *                       name:
 *                         type: string
 *                         example: "Admin"
 */


/**
 * @swagger
 * /api/user/profile:
 *   get:
 *     summary: Get Logged-in User Profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully fetched user profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "9c49649b-c93b-4e84-9f2e-aab89cdccc40"
 *                     name:
 *                       type: string
 *                       example: "Prasanna"
 *                     email:
 *                       type: string
 *                       example: "prasanna@example.com"
 *                     phone:
 *                       type: string
 *                       example: "9876543210"
 *                     department:
 *                       type: string
 *                       example: "IT"
 *                     userRoles:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             example: "d63e8b43-9b4f-4da1-9cd0-84aa6a07e4b0"
 *                           user_id:
 *                             type: string
 *                             example: "9c49649b-c93b-4e84-9f2e-aab89cdccc40"
 *                           role_id:
 *                             type: string
 *                             example: "744006ae-c14a-4de7-afee-6c9d9e300e57"
 *                           role:
 *                             type: object
 *                             properties:
 *                               id:
 *                                 type: string
 *                                 example: "744006ae-c14a-4de7-afee-6c9d9e300e57"
 *                               name:
 *                                 type: string
 *                                 example: "Admin"
 */

