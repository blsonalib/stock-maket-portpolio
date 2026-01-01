import React, {useState, useEffect } from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    NavLink,
    Navigate
} from 'react-router-dom'
import axios from 'axios';
import './App.css';
import Stocks from './component/Stocks';
import Watchlist from './component/Watchlist';

function App() {
   const [watchlist,setWatchlist] = useState([])
   const [stocks,setStocks] = useState([]);

    useEffect(()=>{
        const fetchingStocks = async()=>{
            try {
                const res = await axios.get('http://localhost:5000/api/stocks')
                setStocks(res.data);
            } catch (error) {
              console.error(error) 
            }
        }
        fetchingStocks();
    },[])
  
    useEffect(()=>{   
        fetchWatchlist()
    },[])

    const fetchWatchlist = async(stock)=>{
        const res = await axios.get('http://localhost:5000/api/watchlist')
        setWatchlist(res.data)
    }
  
    const addToWatchlist = async (stock)=>{
      try {
          const res = await axios({
            method:'POST',
            headers: { "Content-Type": "application/json" },
            data: {
                stockId: stock._id,
            },
            url:'http://localhost:5000/api/watchlist'
        })
        if(res.data){
            alert(res.message || "Action completed")
            fetchWatchlist(stock);
        }
      } catch (error) {
         console.error("Error adding to watchlist:", error);
        alert("Failed to add to watchlist");
      }
    }
  return (
    <>
      <Router>
        <nav>
            <NavLink to='/' style={{marginRight:12}} >
                Stocks
            </NavLink>
            <NavLink to='/watchlist'>
                Watchlist
            </NavLink>
        </nav>
        <Routes>
            <Route 
                path='/' 
                element={<Stocks 
                    stocks={stocks}
                    setStocks = {setStocks}
                    addToWatchlist = {addToWatchlist}
                />}
            />
            <Route 
                path='/watchlist'
                element={
                    <Watchlist
                    watchlist={watchlist}
                    setWatchlist={setWatchlist}
                />}
            />
        </Routes>
      </Router>
    </>
  );
}

export default App;
