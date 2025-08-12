import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Subscription Name is required'],//It's required, and gives a custom error message
        trim:true,//This removes any leading or trailing whitespace from the string.
        minLength:2,
        maxLength:100,
    },
    price:{
        type:Number,
        required:[true,'Subscription Price is required'],
        min:[0,'Price must be greater than 0'],//if the price is less than 0, it will give a custom error message
        max:[1000,'Price must be less than 1000'],//if the price is greater than 1000, it will give a custom error message
    },
    currency:{
        type:String,
        enum:['USD','EUR','GBP','INR'],
        default:'INR'
    },
    frequency:{
        type:String,
        enum:['daily','weekly','monthly','yearly'],
    },
    category:{
        type:String,
        enum:['basic','premium','enterprise','lifestyle'],
        required:[true],
    },
    paymentMethod:{
        type:String,
        trim:true,
        required:[true],
    },
    status:{
        type:String,
        enum:['active','cancelled','expired'],
        default:'active',
    },
    startDate:{
        type:Date,//This field must be a Date object
        required:true,
        validate:{//new Date is used to get the current date and time.
            validator:(value)=>value<=new Date(),//This validator is used to check if the start date is less than or equal to the current date.
            message:'Start date must be less than or equal to current date',////Custom error message if validation fails
        }
    },
    renewalDate:{
        type:Date,
        validate:{//this is a custom validator function that checks if the renewal date is greater than or equal to the start date.
            validator:function(value){//using this keyword as it refers to the current document being validated.
                return value>this.startDate;//This validator is used to check if the renewal date is greater than or equal to the current date.
            },
            message:'Renewal date must be greater than or equal to current date',
        }
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,//This means the field stores a MongoDB ObjectId.
        //This tells Mongoose to expect a MongoDB ObjectId (like "66279cfb8e9c...")
        ref:'User',//This is used to reference the User model. It is used to create a relationship between the Subscription and User models.
        required:true,//Every subscription must belong to a user.
        index:true,
    }


},{timestamps:true});//When the subscription is created or updated, the timestamps will be added automatically.

//Auto-calculate renewal date if missing

//Jan 1st
//Monthly
//30days
//Jan 31st
subscriptionSchema.pre('save',function(next){
    if(!this.renewalDate){
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        };
        this.renewalDate=new Date(this.startDate);//Set the renewal date to the start date
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
    }
    //Auto-update the status of the subscription if renewal date has passed
    if(this. renewalDate < new Date()){
        this.status='expired';
    }
    next();//Call the next middleware function in the stack.
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);//Create a model called Subscription based on the subscriptionSchema.
//The model is a class that is used to create and manage documents in the database. The first argument is the name of the model, and the second argument is the schema that defines the structure of the documents in the collection.

export default Subscription;