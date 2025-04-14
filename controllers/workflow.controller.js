import dayjs from 'dayjs';
import Subscription from '../models/subscription.model.js';
import {createRequire} from 'module';//This line imports the createRequire function from the module module, which allows you to create a require function that can be used to load CommonJS modules in an ES module context.
import { sendReminderEmail } from '../utils/send-email.js';
const require = createRequire(import.meta.url);//This line creates a require function that can be used to load CommonJS modules in an ES module context. It uses the URL of the current module (import.meta.url) as the base for resolving module paths.
const {serve}= require ('@upstash/workflow/express');//This line imports the serve function from the @upstash/workflow/express package, which is likely a library for handling workflows in an Express.js application.

const REMINDERS=[7,5,2,1];

export const sendReminders=serve(async(context)=>{
    const {subscriptionId}=context.requestPayload;
    const subscription=await fetchSubscription(context,subscriptionId);

    if(!subscription || subscription.status!='active') return;

    const renewalDate=dayjs(subscription.renewalDate);

    if(renewalDate.isBefore(dayjs())){
        console.log(`Renewal date has passed for subscription ${subscriptionId}.Stopping workflow.`);
        return;
    }

    for(const daysBefore of REMINDERS){
        const reminderDate=renewalDate.substract(daysBefore,'day');
        if(reminderDate.isAfter(dayjs())){
            await sleepUntilReminder(context,`Reminder ${daysBefore} days before`,reminderDate);
        }

        if(dayjs().isSame(reminderDate,'day')){
            await triggerReminder(context,`${daysBefore} days before reminder`,subscription);
        }
    }
});

const fetchSubscription=async (context,subscriptionId)=>{
    return await context.run('get Subscription',()=>{
        return Subscription.findById(subscriptionId).populate('user','email');
    });
};

const sleepUntilReminder=async(context,Label,date)=>{
    console.log(`Sleep until ${label} reminder at ${date}`);
    await context.sleepUntil(label,date.toDate());
};

const triggerReminder=async(context,label,subscription)=>{
    return await context.run(label,async()=>{
        console.log(`Triggering ${label} reminder`);
        //Send email,SMS,push-noti......

        await sendReminderEmail({
            to:subscription.user.email,
            type:reminder.label.subscription,
        })
    })
}
