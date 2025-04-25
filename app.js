import express from 'express';//Express is a web application framework for Node.js, designed for building web applications and APIs.
import cookieParser from 'cookie-parser';//Middleware to parse cookies in request body
import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.route.js';
import subscriptionRouter from './routes/subscription.routes.js';
import {PORT} from './config/env.js';
import connectToDatabase from './Database/mongodb.js';
import errorMiddleware from './middlewares/error.middleware.js';
import arcjetMiddleware from './middlewares/arcjet.middleware.js';
import workflowRouter from './routes/workflow.routes.js';


const app=express();
app.use(express.json());//Middleware to automatically parse incoming JSON in the body of HTTP requests — so you can access it easily with req.body.
app.use(express.urlencoded({extended:false}));//This middleware parses URL-encoded data (i.e., data sent from HTML forms) and makes it available under req.body.
app.use(cookieParser());//Middleware to parse cookies in request body
app.use(arcjetMiddleware);//Arcjet middleware for rate limiting and bot detection

//Routes
//The routes are defined in the respective route files and imported here. The routes are prefixed with /api/v1/ to indicate the version of the API.
///api/v1/auth/sign-up
app.use('/api/v1/auth',authRouter);
app.use('/api/v1/users',userRouter);
app.use('/app/v1/subscriptions',subscriptionRouter);
app.use('/api/v1/workflows',workflowRouter);

app.use(errorMiddleware);//Error handling middleware    

app.get('/',(req,res)=>{//"/" represent route to home
    res.send('Welcome to the Subscription Tracker API!');
});

app.listen(PORT,async()=>{
    console.log(`Subscription Tracker API running on http://localhost:${PORT}`);

    //Connect to database
    await connectToDatabase();
});

export default app;