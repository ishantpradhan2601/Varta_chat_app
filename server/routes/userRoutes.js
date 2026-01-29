const express = require('express');
const { registerUser, authUser, allUsers, updateUserProfile, getAdminUsers, deleteUser } = require('../controllers/userControllers');
const { protect, admin } = require('../middleware/authMiddleware');

const upload = require('../middleware/multer');

const router = express.Router();

router.route('/').post(upload.single('pic'), registerUser).get(protect, allUsers);
router.post('/login', authUser);
router.route('/profile').put(protect, upload.single('pic'), updateUserProfile);
router.route('/admin/users').get(protect, admin, getAdminUsers);
router.route('/admin/users/:id').delete(protect, admin, deleteUser);

module.exports = router;
