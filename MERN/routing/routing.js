import express from "express";
const router = express.Router();
import { register,login,update,Delete } from '../Controller/Student.js';


router.post('/registeruser', register);
router.post('/login', login);

router.put('/update/:id', update);
router.delete('/Delete/:id', Delete);

export default router;

