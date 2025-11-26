
import uuid
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Union
import json
from fastapi import HTTPException
import random
import smtplib
from email.message import EmailMessage
import redis
import os
from database.database import Base , engine
from models.models import userCredentials

app = FastAPI()
Base.metadata.create_all(bind=engine)

class user_creds_payload(BaseModel):
    username: Union[str , None]
    email: Union[str , None]
    password: Union[str , None]
    id:  Union[str ,None] = None
class otp_payload(BaseModel):
    userid: str
    otpValue: int
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get Redis host from environment variable (for Docker) or default to localhost
REDIS_HOST = os.getenv('REDIS_HOST', 'localhost')
REDIS_PORT = int(os.getenv('REDIS_PORT', 6379))

redis_client = redis.Redis(host=REDIS_HOST, port=REDIS_PORT, decode_responses=True)

def generateOTP():
    otp = ""
    for i in range(6):
        otp = otp + str(random.randint(0,9))
    return otp

def rate_limiter(key: str , limit , window_seconds):
    current = redis_client.incr(key)

    if(current ==1):
        redis_client.expire(key , window_seconds)
    if(current > limit):
        timeToLive = redis_client.ttl(key)
        raise HTTPException(429, f"wait for {timeToLive} seconds before sending request again")
    

def sent_otp_email(mail:str):
   
    otp = generateOTP()
    from_mail = 'shreya.xyz.wtf@gmail.com'
    msg = EmailMessage()
    msg['Subject'] = "OTP verification"
    msg['From']  = from_mail
    msg['To'] = mail
    msg.set_content("Your OTP is" + otp)
    try:
        server = smtplib.SMTP("smtp.gmail.com" , 587)
        server.starttls()
        server.login("shreya.xyz.wtf@gmail.com" , 'wnqg jxff zebx riox' )
        server.send_message(msg)
        return otp
    except Exception as e:
        raise HTTPException(502 , e)
    
@app.post('/verify-otp')   
def verify_otp(payload: otp_payload):
    rate_limiter(payload.userid , 4, 60)
    stored_otp = redis_client.get(f"otp:{payload.userid}")
    print("=======get otpp" , stored_otp , type(stored_otp))
    print("payload otp" , payload.otpValue , type(payload.otpValue))
    if(stored_otp is None):
        raise HTTPException(400 , "OTP expired")
    if(str(stored_otp) == str(payload.otpValue)):
        redis_client.delete(f"otp:{payload.userid}")
        return{"message":"otp verified"}
    else:
        raise HTTPException(400 , "OTP not matched")
    
@app.post('/add-creds')
def addUserCredentials(payload: user_creds_payload):
    rate_limiter(payload.email , 3 , 60)
    data_dict = payload.model_dump()
    data_dict["id"] = str(uuid.uuid4())  
    # Try reading existing data   
    otp = sent_otp_email(payload.email)
    print("=====> idddd", payload.id)
    redis_client.setex(f"otp:{data_dict['id']}" , 600 , otp)
    with open("credentials.json", "r") as f:
        existing_data = json.load(f)
    if isinstance(existing_data, dict):
        existing_data = [existing_data]
    else:
        existing_data = []

    # Append new entry
    existing_data.append(data_dict)

    # Save back to JSON file
    with open("credentials.json", "w") as f:
        json.dump(existing_data, f, indent=4)

    return {"message": "saved", "data": data_dict["id"]}

@app.get('/get-creds')
def getUserCreds():
    try:
        with open("credentials.json", "r") as f:
            data = json.load(f)
        return data
    except FileNotFoundError:
        return {"message": "No data found"}
    