from typing import Annotated
from sqlalchemy.orm import Session
from fastapi import FastAPI, Depends
import models 
from models import Todos
from database import engine, sessionlocal

app= FastAPI()
models.Base.metadata.create_all(bind=engine)

#dependancy injection depends
def get_db():
  db = sessionlocal() #now able to contact the database
  try:
    yield db # return 
  finally:
    db.close()

db_dependency = Annotated[Session, Depends(get_db)]

@app.get("/")
async def read_all(db : db_dependency) :
  return db.query(Todos).all()
