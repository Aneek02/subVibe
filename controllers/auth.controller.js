import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET,JWT_EXPIRES_IN } from '../config/env.js';
import User from '../models/user.model.js';

//req.body->is an object containing data from the client (POST request)
export const signUp=async(req,res,next)=>{
    const session=await mongoose.startSession();//Starting a session for transaction
    session.startTransaction();//Starting transaction
    try{
        const {name,email,password}=req.body;//descturing the data from req.body

        //Check if user  already exists
        const exsistingUser=await User.findOne({email});//Checking if user already exists in the database
        //finds the first document that matches the query criteria and returns it. If no documents match, it returns null.

        if(exsistingUser){
            const error=new Error('User already exists');
            error.statusCode=409;//409:Conflict
            throw error;
        }

        //Hash password using bcryptjs
        const salt=await bcrypt.genSalt(10);//Generating salt for hashing password 
        //Higher numbers are more secure but slower to generate.
        //The salt is a random value that is used to make the hash more secure by adding randomness to it.
        const hashedPassword=await bcrypt.hash(password,salt);//Hashing password

        //Creating user object
        const newUsers=await User.create([{
            name,
            email,
            password:hashedPassword,
        }],{session});//Creating user object and passing session to it
        //session helps us to obtain atomicity(all or nothing) in transactions.
        //If any operation fails, all operations will be rolled back.
        const token=jwt.sign({userId:newUsers[0]._id},JWT_SECRET,{expiresIn:JWT_EXPIRES_IN});//Generating token using jsonwebtoken

        await session.commitTransaction();//Committing transaction
        //Comminting means that all operations will be saved to the database.
        session.endSession();//Ending session

        res.status(201).json({//Sending response to client
            //201 status code indicates that the request has been fulfilled and a new resource has been created.
            success:true,////Sending success status to client
            message:'User created successfully',
            data:{
                token,////Sending JWT token to client
                user:newUsers[0]//Sending user object to client
            }
        });

    }catch(err){
        await session.abortTransaction();//Aborting transaction
        session.endSession();//Ending session
        next(err);//Passing error to error middleware
        //*next() is a function that passes control to the next middleware function in the stack.
    }
}
export const signIn=async(req,res,next)=>{
    try{
        const {email,password}=req.body;

        const user=await User.findOne({email});

        if(!user){
            const error=new Error('User not found');
            error.statusCode=404;//404:Not Found
            throw error;
        }
        const isPasswordValid=await bcrypt.compare(password,user.password);//Compares the hashed password

        if(!isPasswordValid){
            const error=new Error('Invalid password');
            error.statusCode=401;
            throw error;
        }
        const token=jwt.sign({userId:user._id},JWT_SECRET,{expiresIn:JWT_EXPIRES_IN});

        res.status(200).json({//200:OK
            //200 status code indicates that the request has succeeded.
            success:true,
            message:'User signed successfully!',
            data:{
                token,
                user,
            }
        });
    }catch(err){
        next(err);
    }
}

export const signOut=async(req,res,next)=>{

}