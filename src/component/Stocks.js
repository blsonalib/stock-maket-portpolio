import React, {useState, useEffect } from 'react';

const Stocks = (props)=>{
    const {stocks, addToWatchlist} = props;
   
    function computeColor(stock) {
        if (!stock) return "black";
        const current = stock.initial_price;
        const compare = stock.price_2007;
        if (typeof current === "number" && typeof compare === "number") {
            return current >= compare ? "green" : "red";
        }
        return "black";
    }

    return(
        <>
            <div className="App" style={{ padding: 16 }}>
                 <h1>Stock Market Mern App</h1>
                <h2>Stocks</h2>
                <ul>
                    {
                        stocks?.map((stock)=>(
                            <li>
                                <strong>{stock.company}</strong>  
                                 <span style={{ color: computeColor(stock), marginLeft: 8 }}>
                                    ${stock.initial_price ?? "N/A"}
                                </span>
                                <button
                                    onClick={()=>addToWatchlist(stock)}
                                >
                                Add to My Watchlist
                               </button> 
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}
export default Stocks;