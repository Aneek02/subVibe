import mongoose from 'mongoose';
import {DB_URI,NODE_ENV} from '../config/env.js';

// Check if the DB_URI environment variable is defined
if(!DB_URI){
    throw new Error('Please define the MONGODB_URI environment variable inside .env.<development/production>.local');
}

const connectToDatabase=async()=>{
    try{
        await mongoose.connect(DB_URI);
        console.log(`Connected to database in ${NODE_ENV} mode`);
    }catch(err){
       // console.log('Error conecting to database:',err);
        console.error('Error connecting to database:', err.message);
        console.error('Ensure the DB_URI is correct:', DB_URI);
        process.exit(1);//Failure
    }
}

export default connectToDatabase;