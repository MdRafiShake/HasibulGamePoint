import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Receipt from "./recipt";
import { useNavigate } from "react-router";

const TransitionHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState({});
  const navigate= useNavigate()

  const user = useSelector((state) => state.auth.user);

  const receiptRef = useRef();

  // Fetch orders by email
  useEffect(() => {
    if (!user?.email) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/get/order-records/email/${user.email}`
        );
        const data = await response.json();

        if (response.ok) {
          setOrders(data.records || []);
          setError("");
        } else {
          setOrders([]);
          setError(data.error || "Failed to fetch transactions");
        }
      } catch (err) {
        console.error("Error fetching transactions:", err);
        setOrders([]);
        setError("Failed to fetch transactions");
        navigate("/error")
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user?.email]);

  // Expand/collapse order
  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Download PDF for a specific order
  const handleDownload = async (order) => {
    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.top = "-10000px";
    document.body.appendChild(container);

    // Render Receipt component
    const receiptElement = <Receipt order={order} ref={receiptRef} />;
    import("react-dom/client").then(({ createRoot }) => {
      const root = createRoot(container);
      root.render(receiptElement);

      setTimeout(async () => {
        const canvas = await html2canvas(container);
        const imgData = canvas.toDataURL("image/png");
        const doc = new jsPDF();
        doc.addImage(imgData, "PNG", 10, 10, 180, 0);
        doc.save(`Receipt_${order.orderId}.pdf`);
        root.unmount();
        document.body.removeChild(container);
      }, 500);
    });
  };

  return (
    <div className="w-[97%] 2xl:max-w-[2000px] mx-auto min-h-[200px] md:min-h-[300px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 mt-[15px] rounded-2xl shadow-lg border border-white/10 p-6">
      <h2 className="text-2xl font-bold text-center mb-4">Order History</h2>

      {loading ? (
        <p className="text-center text-slate-400 mt-4">Loading...</p>
      ) : error ? (
        <p className="text-center text-red-500 mt-4">{error}</p>
      ) : orders.length === 0 ? (
        <p className="text-slate-400 text-center mt-4">No transactions yet.</p>
      ) : (
        <div className="space-y-4 mt-6">
          {orders.map((order) => {
            const id = order._id ;
            return (
              <div
                key={id}
                className="bg-slate-800 rounded-xl shadow-md p-4 hover:bg-slate-700 transition-all duration-300"
              >
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleExpand(id)}
                >
                  <span className="font-semibold text-slate-100">
                    {order.serviceName || order.productName}
                  </span>
                  <span className="text-xl text-slate-200">{expanded[id] ? "−" : "+"}</span>
                </div>

                {expanded[id] && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 text-sm text-slate-300">
                    <p>
                      <span className="font-semibold text-slate-100">Order ID:</span>{" "}
                      {order.orderId}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-100">Unit:</span>{" "}
                      {order.serviceUnit || order.productUnit}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-100">Price:</span>{" "}
                      {order.servicePrice || order.price} tk
                    </p>
                    <p>
                      <span className="font-semibold text-slate-100">Transaction ID:</span>{" "}
                      {order.transitionId || order.transitionID}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-100">Confirmation Date:</span>{" "}
                      {new Date(order.createdAt || order.confirmationDate).toLocaleString()}
                    </p>
                    <button
                      className="col-span-1 mt-2 md:col-span-2 px-4 py-2 bg-green-600 rounded hover:bg-green-500 transition"
                      onClick={() => handleDownload(order)}
                    >
                      Download PDF
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TransitionHistory;
