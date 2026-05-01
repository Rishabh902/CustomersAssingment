from fastapi import FastAPI, HTTPException
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware 

from pathlib import Path 
app=FastAPI()

#Add CORS headers so the frontend can call the API from a different port.

# we are using frontend reactjs so backend and front both are running diffrent port .
# so we are using cors middleware  
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent   # backend folder
DATA_DIR = BASE_DIR / "newdata"              # correct path

#load all data 
def load_csv(file_name):
    df = pd.read_csv(DATA_DIR / file_name)
    return df.to_dict(orient="records")


###all api routes 

##Each endpoint must read from the corresponding CSV output generated in Part 2.


@app.get("/")
def home():
    return {"message" : "Api is working fine "}

#check status 
@app.get("/health")
def health():
    return {"status": "ok"}

# total monthly revenue

@app.get("/api/revenue")
def get_revenue():
    return load_csv("monthly_revenue.csv")

#top customers

@app.get("/api/top-customers")
def get_top_customers():
    return load_csv("top_customers.csv")

#all category

@app.get("/api/categories")
def get_categories():
    return load_csv("category_performance.csv")

#all regions 

@app.get("/api/regions")
def get_regions():
    return load_csv("regional_analysis.csv")


