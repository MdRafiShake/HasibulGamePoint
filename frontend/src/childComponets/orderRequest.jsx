import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

const OrderRequest = () => {
  const user = useSelector((state) => state.auth.user);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !user.email) return; // Wait until user loads
    const fetchOrders = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/get/orders/${user.email}`
        );
        const data = await response.json();

        if (response.ok) {
          setOrders(data.orders);
        } else {
          console.error(data.error || "No orders found");
                   navigate("/error")
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
                 navigate("/error")
      }
    };

    fetchOrders();
  }, [user]); // run when user loads

  return (
    <div className="w-[97%] 2xl:max-w-[2000px] mx-auto min-h-[200px] md:min-h-[300px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 mt-[15px] rounded-2xl shadow-lg border border-white/10 p-6">
      <h2 className="text-2xl font-bold text-center mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <p className="text-slate-400 text-center mt-4">No orders yet.</p>
      ) : (
        <div className="space-y-4 mt-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-slate-800 rounded-xl shadow-md p-4 hover:bg-slate-700 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-2">
                <p className="font-semibold text-lg">{order.serviceName}</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    order.orderStatus === "Pending"
                      ? "bg-yellow-500 text-black"
                      : order.orderStatus === "Completed"
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                  }`}
                >
                  {order.orderStatus}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-300">
                <p><span className="font-semibold text-slate-100">Order ID:</span> {order.id}</p>
                <p><span className="font-semibold text-slate-100">User Email:</span> {order.userMail}</p>
                <p><span className="font-semibold text-slate-100">Service ID:</span> {order.serviceID}</p>
                <p><span className="font-semibold text-slate-100">Account Type:</span> {order.accountType}</p>
                <p><span className="font-semibold text-slate-100">Account ID:</span> {order.accountId}</p>
                <p><span className="font-semibold text-slate-100">Password:</span> {order.accountPassword}</p>
                <p><span className="font-semibold text-slate-100">Unit:</span> {order.serviceUnit}</p>
                <p><span className="font-semibold text-slate-100">Price:</span> {order.servicePrice} tk</p>
                <p><span className="font-semibold text-slate-100">WhatsApp:</span> {order.whatsappNumber}</p>
                <p><span className="font-semibold text-slate-100">Payment Method:</span> {order.paymentMethod}</p>
                <p><span className="font-semibold text-slate-100">Transaction ID:</span> {order.transitionId}</p>
                <p><span className="font-semibold text-slate-100">Created At:</span> {new Date(order.createdAt).toLocaleString()}</p>
                <p><span className="font-semibold text-slate-100">Updated At:</span> {new Date(order.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderRequest;
