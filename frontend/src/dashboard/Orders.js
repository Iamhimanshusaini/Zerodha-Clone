import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from 'axios'


const Orders = () => {
  const token = localStorage.getItem('token')
  const [allOrder, setAllOrder] = useState([])
  useEffect(() => {
    axios.get('https://zerodha-iedh.onrender.com/orders', {
      headers: {
        authorization: `Bearer ${token}`
      }
    }).then(res => {
      // console.log(res.data)
      setAllOrder(res.data)
    })
  }, [])
  return (
    <>
      <h3 className="title">Orders ({allOrder.length})</h3>

      {
        allOrder.length > 0 ? (
          < div className="order-table">
            <table>
              <tr>
                <th>Product</th>
                <th>Qty.</th>
                <th>price</th>
              </tr>

              {allOrder.map((stock, index) => {
                return <tr>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.price}</td>
                </tr>
              })
              }


            </table>
          </div >
        )
          :
          (
            <div className="orders">

              <div className="no-orders">
                <p>You haven't placed any orders today</p>

                <Link to={"/"} className="btn">
                  Get started
                </Link>
              </div>
            </div>
          )
      }






    </>

  );
};

export default Orders;
