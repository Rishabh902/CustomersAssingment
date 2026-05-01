## Customer Analytics Dashboard

This project is a complete end-to-end data analytics solution that processes raw customer, order, and product data to generate meaningful business insights and visualize them through an interactive dashboard.


**Project Overview**

The system performs:

-Data cleaning and preprocessing
-Data merging and transformation
-Backend API development using FastAPI
-Frontend dashboard using React.js
-Optional Docker deployment

Data Cleaning
-Removed duplicate customer based on customer_id
-Standardized email format and validated emails
-Handled missing values 
-Converted date formats into consistent datetime format
-Standardized order status 


Backend (FastAPI)

APIs:

/api/revenue
/api/top-customers
/api/categories
/api/regions
/health


Frontend -React.js

Dashboard including:

- Line chart (Monthly Revenue)
- Bar chart (Category Performance)
- Top Customers Table 
- Regional Summary Table
- Date filter for revenue 

run backend 

cd backend
python -m uvicorn main:app --reload 

run frontend 

cd frontend
npm install
npm run dev


docker
docker-compose up --build
