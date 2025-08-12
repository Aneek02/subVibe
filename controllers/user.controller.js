import User from '../models/user.model.js'

//Get all users from DB
export const getUsers=async(req,res,next)=>{
    try{
        const users=await User.find();//.find() returns all users from the DB

         res.status(200).json({success:true,data:users});
    }catch(err){
        next(err);
    }
}

//Get single user from DB
export const getUser=async(req,res,next)=>{
    try{
        const user=await User.findById(req.params.id).select('-password');//Selecting all fields except password
        //req.params.id is the id of the user we want to get

        if(!user){
            const error=new Error('User not found');
            error.statusCode=404;
            throw error;
        }

        res.status(200).json({success:true,data:user});
    }catch(err){
        next(err);
    }
}   