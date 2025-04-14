import mongoose from'mongoose'

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'User Name is required'],
        trim:true,
        minLength:2,
        maxLength:50,
    },
    email:{
        type:String,
        required:[true,'User Email is required'],
        unique:true,
        trim:true,
        lowercase:true,
        //match:[/\S+@\S+\./,'Please provide a valid email address'],\
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    password:{
        type:String,
        required:[true,'User Password is required'],
        minLength:6,
    }
},{timestamps:true});//When the user is created or updated, the timestamps will be added automatically.

const User=mongoose.model('User',userSchema);//Create a model called 'User' based on the userSchema.
//The model is a class that is used to create and manage documents in the database. The first argument is the name of the model, and the second argument is the schema that defines the structure of the documents in the collection.

export default User;
//{name:'John Doe',email:'jhonny@gmail.com',password:'123456'}