const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../util/authMiddleware');
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({storage});

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management endpoints
 */

/**
 * @swagger
 * /users/:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     description: Retrieve a list of all registered users (requires authentication)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserResponse'
 *             example:
 *               - email: "mentor@example.com"
 *                 userName: "mentor01"
 *                 role: "mentor"
 *                 subjects: ["node", "react"]
 *               - email: "employee@example.com"
 *                 userName: "employee01"
 *                 role: "mentee"
 *                 subjects: ["javascript"]
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Unauthorized!"
 *       404:
 *         description: No users found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "No users found!"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Failed to fetch users"
 *               error: "File system error"
 */
router.get('/',authMiddleware.verifyToken,userController.getUsers);

/**
 * @swagger
 * /users/upload-image:
 *   post:
 *     summary: Upload user image
 *     tags: [Users]
 *     description: Upload an image file for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Image file (JPEG or PNG, max 10MB)
 *     responses:
 *       200:
 *         description: Image uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *             example:
 *               message: "Image uploaded successfully!"
 *       400:
 *         description: Invalid image or validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Failed to upload image"
 *               error: "Image must be a JPEG or PNG!"
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Unauthorized!"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Failed to upload image"
 *               error: "File system error"
 */
router.post('/upload-image',authMiddleware.verifyToken,upload.single('image'),userController.uploadImage);

/**
 * @swagger
 * /users/update-role:
 *   put:
 *     summary: Update user role
 *     tags: [Users]
 *     description: Update the role of any user (requires mentor authentication)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateRoleRequest'
 *           example:
 *             email: "employee@example.com"
 *             role: "mentor"
 *     responses:
 *       200:
 *         description: Role updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 updatedUser:
 *                   $ref: '#/components/schemas/UserResponse'
 *             example:
 *               message: "Role updated successfully!"
 *               updatedUser:
 *                 email: "employee@example.com"
 *                 userName: "employee01"
 *                 role: "mentor"
 *       400:
 *         description: Validation error or self-update attempt
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               selfUpdate:
 *                 summary: Self update attempt
 *                 value:
 *                   message: "You cannot update your own role!"
 *               missingEmail:
 *                 summary: Missing email
 *                 value:
 *                   message: "Email is required to update role!"
 *               invalidRole:
 *                 summary: Invalid role
 *                 value:
 *                   message: "Failed to update role"
 *                   error: "Invalid role! Valid roles are: mentee, mentor"
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Unauthorized! Token required."
 *       403:
 *         description: Access denied - Only mentors can update roles
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Access denied! Only mentors can update roles."
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "User not found with the provided email!"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Failed to update role"
 *               error: "File system error"
 */
router.put('/update-role',authMiddleware.mentorMiddleware,userController.updateRole);


module.exports=router;