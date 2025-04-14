//Create a subcription->middleware(check for renewal date)->middleware(check for error)->next->controller(handles main logic)
const errorMiddleware = (err, req, res, next) => {
  try {
    let error = { ...err };//Destructuring the error object because we want to keep the original error object intact
    error.message = err.message;
    console.log(err);

    //Mongoose bad ObjectId
    if (err.name === "CastError") {
      const message = `Resource not found. Invalid: ${err.path}`;
      error = new Error(message);
      error.statusCode = 404;
    }

    //Mongoose duplicate key
    if( err.code === 11000) {
      const message = `Duplicate ${Object.keys(err.keyValue)} entered`;
      error = new Error(message);
      error.statusCode = 400;
    }

    //Mngoose validation error
    if (err.name === "ValidationError") {
      const message = Object.values(err.errors).map((value) => value.message);//Mapping through the errors and getting the message from each error
      error = new Error(message.join(", "));//Joining the array of messages into a single string
      error.statusCode = 400;
    }
    res.status(error.statusCode || 500).json({success:false,error:err.message||'Server Error'});
    
  } catch (error) {
    next(error);
  }
};

export default errorMiddleware;
