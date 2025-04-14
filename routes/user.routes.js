import {Router} from 'express';
import authorize from '../middlewares/auth.middleware.js'
import {getUsers,getUser} from '../controllers/user.controller.js'

const userRouter=Router();

//GET/users->get all users
//GET/users/:id->get user by id

//get route
userRouter.get('/',getUsers);

userRouter.get('/:id',authorize,getUser);//Add middlewares before the controller function
//post route
userRouter.post('/',(req,res)=>res.send({title:'CREATE new user'}));
//put route
userRouter.put('/:id',(req,res)=>res.send({title:'UPDATE user'}));
//delete route
userRouter.delete('/:id',(req,res)=>res.send({title:'DELETE user'}));

export default userRouter;