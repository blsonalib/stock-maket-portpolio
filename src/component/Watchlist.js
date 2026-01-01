
import React,{useState,useEffect} from "react";
import axios from "axios";
const Watchlist=(props)=>{
    const {watchlist} = props;
    
    return(
        <>
            <div className="App" style={{ padding: 16 }}>
                <h1>Stock Market Mern App</h1>
                <h2>My Watchlist</h2>
                {
                    watchlist.length ===0?(
                        <p>No items in watchlist</p>
                    ):(
                        <ul>
                            {
                                watchlist.map(item=>
                                    { const stock = item.stockId || item;
                                    return (
                                    <li key={item.stockId || item}>
                                        <strong>{stock.company}</strong>
                                         <span style={{ marginLeft: 8 }}>
                                             ${stock.initial_price ?? "N/A"}
                                        </span>
                                    </li>
                                )})
                            }
                        </ul>
                    )
                }
            </div>
        </>
    )
}
export default Watchlist;