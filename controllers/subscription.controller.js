import Subscription from '../models/subscription.model.js'
import { workflowClient } from '@upstash/workflow'; 
import {SERVER_URL} from '../config/env.js';
import {workFlowRunId} from '@upstash/workflow/client';

//This function creates a new subscription
//It checks if the user is authenticated by checking the token
export const createSubscription=async(req,res,next)=>{
    try{
        const subscription=await Subscription.create({////Create a new subscription in the database
            ...req.body,//entire request body
            user:req.user._id,//which user is trying to create subscription
        });

        await workflowClient.trigger({//This line triggers a workflow in Upstash
            url:`${SERVER_URL}/api/v1/subscription/reminder`,
            body:{
                subscriptionId:subscription.id,////The ID of the subscription that was just created
            },
            headers:{
                'content-type':'application/json',//sending JSON data only
            },
            retries:0,//No automatic retry if the request fails (you can set this higher if you want fault-tolerance).
        })

        res.status(201).json({subscription,workFlowRunId});
    }catch(e){
        next(e);
    }
}

//This function retrieves all subscriptions for a user
//It checks if the user id in the request matches the user id in the token
export const getUserSubscriptions=async(req,res,next)=>{
    try{
        //Check if the user is the same as the one in the token
        if(req.user.id !=req.params.id){////If the user id in the request does not match the user id in the token, throw an error
            const error=new Error('You are not the owner of this account');
            error.status=401;//401:Unauthorized
            throw error;
        }

        //Find all subscriptions for the user in the database
        const subscriptions=await Subscription.find({user:req.params.id});

        res.status(200).json({success:true,data:subscriptions});
    }catch(e){
     next(e);
    }
}