const express= require("express");
const router=express.Router();

const {protect}= require('../middleware/authMiddleware.js');
const {admin}=require('../middleware/adminMiddleware.js');
const {createOrder,getorders,getOrderById,updateOrderStatus}=require('../controllers/orderController.js');


router.route('/').post(protect,createOrder).get(protect,admin, getorders);
router.put('/myorders',protect,admin,updateOrderStatus);
router.get('/:id/status',protect,admin,getOrderById);