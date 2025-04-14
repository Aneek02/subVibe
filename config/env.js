import {config} from 'dotenv';//dotenv is package

config({path:`.env.${process.env.NODE_ENV || 'development'}.local`});//Extract all environment variables

export const {  
    PORT,
    NODE_ENV,
    DB_URI,
    JWT_SECRET,JWT_EXPIRES_IN,
    ARCJET_KEY,ARCJET_ENV,
    QSTASH_TOKEN,QSTASH_URL,
    EMAIL_PASSWORD,
}=process.env;//comming from env var file


