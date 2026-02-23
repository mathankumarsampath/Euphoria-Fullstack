import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import dummyData from "../data/dummyProducts.json";

export const DataContext = createContext();

export default function ProductContext({ children }) {
    const [data, setData] = useState([]);  // State to store product data
    const [loading, setLoading] = useState(true);  // State to manage loading state
    const [error, setError] = useState(null);  // State to manage error message

    useEffect(() => {
        // Fetching product data from the API without authentication token
        axios
            .get("http://127.0.0.1:8000/api/v1/products/")  // Endpoint to get products
            .then((response) => {
                setData(response.data.data);  // Assuming the response contains a 'data' field for products
                setLoading(false);  // Set loading to false after data is fetched
            })
            .catch((err) => {
                console.log("ProductApi Catch Block Triggered:", err);
                console.log("Using Dummy Data in Context:", dummyData.data);
                setData(dummyData.data); // Fallback to dummy data
                setError(null); // Clear error to allow UI to render
                setLoading(false);
            });
    }, []);  // Empty dependency array to fetch data once when the component mounts

    return (
        <DataContext.Provider value={{ data, loading, error }}>
            {children}  {/* Render children wrapped by the context provider */}
        </DataContext.Provider>
    );
}
