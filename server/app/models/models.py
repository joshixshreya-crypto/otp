from sqlalchemy import Column, String
from database import Base

class userCredentials(Base):
    __tablename__ = "user_creds"
    id = Column(String , primary_key = True , index = True)
    username = Column(String)
    email = Column(String)
    password = Column(String)

