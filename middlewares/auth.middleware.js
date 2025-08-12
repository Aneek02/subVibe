import jwt from 'jsonwebtoken'
import { JWT_SECRET} from "../config/env.js"
import User from '../models/user.model.js'


//If someone is trying to get user details=>authorize middle=>verify=>if valid=>next=>get user details
const authorize=async (req,res,next)=>{
    try{
        let token;

        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){//if token is present in the header and starts with Bearer,extract it
            //Bearer token
            token=req.headers.authorization.split(' ')[1];//Extract token from header
        }
        if(!token)return res.status(401).json({message:'Unauthorized'});//if token is not present
        //Verify token=>if valid=>get user details from DB

        const decoded=jwt.verify(token,JWT_SECRET);//Verify token using JWT_SECRET
        //decoded is an object containing the payload of the token

        const user=await User.findById(decoded.userId);

        if(!user)return res.status(401).json({message:'Unauthorized'});

        req.user=user;

    }catch(err){
        res.status(401).json({message:'Unauthorized',err:err.message});
    }
}
export default authorize;
