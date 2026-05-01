import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, ResponsiveContainer
} from "recharts";

//backend api 
const API = "http://127.0.0.1:8000";

function App() {
  // useState we are initializing all value
  //useState is used to initialize and manage state values
  const [revenue, setRevenue] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startMonth, setStartMonth] = useState("");// for start date range 
  const [endMonth, setEndMonth] = useState(""); // end date range 

  // useeffect , we are perfom action so we are using useEffect
  useEffect(() => {
    async function fetchData() {
      try {
        //fetch data 
        const revenueRes = await axios.get(`${API}/api/revenue`);
        const customersRes = await axios.get(`${API}/api/top-customers`);
        const categoriesRes = await axios.get(`${API}/api/categories`);
        const regionsRes = await axios.get(`${API}/api/regions`);

        // use console for debug all apis 
        console.log("Revenue:", revenueRes.data);
        console.log("Customers:", customersRes.data);
        console.log("Categories:", categoriesRes.data);
        console.log("Regions:", regionsRes.data);

        setRevenue(revenueRes.data);
        setCustomers(customersRes.data);
        setCategories(categoriesRes.data);
        setRegions(regionsRes.data);
      } catch (error) {
        console.log("API Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <h2 className="loading">Loading data...</h2>;
  }


  const filteredRevenue = revenue.filter((item) => {
    if (!startMonth && !endMonth) return true;
    if (startMonth && item.order_year_month < startMonth) return false;
    if (endMonth && item.order_year_month > endMonth) return false;
    return true;
  });
  return (
    <div className="container">
      <h1 style={{ color: "Black" }}>Customer Analytics Dashboard</h1>

      <div className="card">
        <h2 style={{ color: "Black" }}>Monthly Revenue</h2>

        <input className="date"
          type="month"
          value={startMonth}
          onChange={(e) => setStartMonth(e.target.value)}
        />

        <input className="date"
          type="month"
          value={endMonth}
          onChange={(e) => setEndMonth(e.target.value)}
        />

        {revenue.length === 0 ? (
          <p style={{ color: "Black" }}>No revenue data available</p>

        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenue} data={filteredRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="order_year_month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="card">
        <h2 style={{ color: "Black" }}>Top Customers</h2>
        

        {customers.length === 0 ? (
          <p style={{ color: "Black" }}>No customer data available</p>

        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Region</th>
                <th>Total Spend</th>
                {/* <th>Churned</th> */}
              </tr>
            </thead>

            <tbody>
              {customers.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.region}</td>
                  <td>{item.total_spend}</td>
                  {/* <td>{String(item.churned)}</td> */}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2 style={{ color: "Black" }}>Category Performance</h2>

        {categories.length === 0 ? (
          <p style={{ color: "Black" }}> No category data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categories}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="total_revenue"
                fill="#16a34a"
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="card">
        <h2 style={{ color: "Black" }}>Regional Analysis</h2>

        {regions.length === 0 ? (
          <p style={{ color: "Black" }}>No region data available</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Region</th>
                <th>Customers</th>
                <th>Orders</th>
                <th>Revenue</th>
              </tr>
            </thead>

            <tbody>
              {regions.map((item, index) => (
                <tr key={index}>
                  <td>{item.region}</td>
                  <td>{item.total_customers}</td>
                  <td>{item.total_orders}</td>
                  <td>{item.total_revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;