import React, { useState, useEffect } from "react";

const ClientsOrders = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [expandedOrders, setExpandedOrders] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch orders from backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${import.meta.env.VITE_API_URL}/get/orders`);
        const data = await response.json();

        if (response.ok) {
          setOrders(data.orders || []);
          setError("");
        } else {
          setOrders([]);
          setError(data.error || "Failed to fetch orders");
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrders([]);
        setError("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const toggleExpand = (id) => {
    setExpandedOrders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Change order status
  const changeStatus = async (index) => {
    const currentOrder = orders[index];
    if (["Completed", "Cancelled"].includes(currentOrder.orderStatus)) return;

    const newStatus =
      currentOrder.orderStatus === "Pending" ? "Received" : "Completed";

    try {
      setLoading(true);

      // Update order status first
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/update/order/${currentOrder._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderStatus: newStatus }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        if (newStatus === "Completed") {
          // Add to orderRecord collection
          await fetch(`${import.meta.env.VITE_API_URL}/record/create/order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: currentOrder.id,
              userMail: currentOrder.userMail,
              serviceName: currentOrder.serviceName,
              serviceUnit: currentOrder.serviceUnit,
              servicePrice: currentOrder.servicePrice,
              transitionId: currentOrder.transitionId,
            }),
          });

          // Delete the order from orders collection
          await fetch(`${import.meta.env.VITE_API_URL}/delete/order/${currentOrder.id}`, {
            method: "DELETE",
          });

          // Remove from frontend state
          setOrders((prev) => prev.filter((_, i) => i !== index));
          alert("Order completed, moved to records and deleted.");
        } else {
          // Update frontend state for non-completed status
          setOrders((prev) => {
            const updated = [...prev];
            updated[index].orderStatus = newStatus;
            return updated;
          });
          alert(`Order status updated to ${newStatus}`);
        }
      } else {
        alert(data.error || "Failed to update order status");
      }
    } catch (err) {
      console.error("Error updating order:", err);
      alert("Failed to update order status");
    } finally {
      setLoading(false);
    }
  };

  // Cancel order
 // Cancel order and delete it if confirmed
const cancelOrder = async (index) => {
  const currentOrder = orders[index];
  if (["Completed", "Cancelled"].includes(currentOrder.orderStatus)) return;

  const confirmCancel = window.confirm(
    "Are you sure you want to cancel this order? This will delete the order."
  );
  if (!confirmCancel) return;

  try {
    setLoading(true);

    // Delete the order from backend
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/delete/order/${currentOrder.id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    if (response.ok) {
      // Remove order from frontend state
      setOrders((prev) => prev.filter((_, i) => i !== index));
      alert("Order has been cancelled and deleted.");
    } else {
      alert(data.error || "Failed to cancel order");
    }
  } catch (err) {
    console.error("Error cancelling order:", err);
    alert("Failed to cancel order");
  } finally {
    setLoading(false);
  }
};


  const copyToClipboard = (value) => {
    navigator.clipboard.writeText(value);
    alert("Copied to clipboard!");
  };

  return (
    <div className="w-full">
      <div className="bg-white/10 border border-white/20 rounded-2xl shadow-lg p-4">
        <div className="flex justify-between items-center mb-4">
          <p className="text-xl font-semibold">
            Clients Orders <span className="text-lime-500">({orders.length})</span>
          </p>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-10 h-10 rounded-full text-white font-bold text-lg transition ${
              isOpen
                ? "bg-red-600 hover:bg-red-500"
                : "bg-blue-600 hover:bg-blue-500"
            }`}
          >
            {isOpen ? "-" : "+"}
          </button>
        </div>

        {loading ? (
          <p className="text-center text-slate-400 mt-4">Loading orders...</p>
        ) : error ? (
          <p className="text-center text-red-500 mt-4">{error}</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-slate-400 mt-4">No orders found.</p>
        ) : (
          isOpen &&
          orders.map((order, index) => (
            <div
              key={order._id}
              className="bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden p-4 mb-4"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-xl text-amber-600">
                  {order.userMail}
                </span>
                <span className="font-semibold text-lg">
                  {order.serviceName} ({order.id})
                </span>
                <button
                  onClick={() => toggleExpand(order._id)}
                  className={`w-10 h-10 rounded-full text-white text-lg font-bold transition ${
                    expandedOrders[order._id]
                      ? "bg-red-600 hover:bg-red-500"
                      : "bg-blue-600 hover:bg-blue-500"
                  }`}
                >
                  {expandedOrders[order._id] ? "-" : "+"}
                </button>
              </div>

              {expandedOrders[order._id] && (
                <>
                  {/* Row 1 */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Order ID:</span>
                      <span>{order.id}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Service:</span>
                      <span>{order.serviceName}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Service ID:</span>
                      <span>{order.serviceID}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Account Type:</span>
                      <span>{order.accountType}</span>
                    </div>
                    <div className="flex flex-col col-span-2">
                      <span className="font-semibold text-red-500">Account ID:</span>
                      <div className="flex items-center gap-2">
                        <span>{order.accountId}</span>
                        <button
                          onClick={() => copyToClipboard(order.accountId)}
                          className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-500"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Password:</span>
                      <div className="flex items-center gap-2">
                        <span>{order.accountPassword}</span>
                        <button
                          onClick={() => copyToClipboard(order.accountPassword)}
                          className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-500"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Unit:</span>
                      <span>{order.serviceUnit}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Price:</span>
                      <span>{order.servicePrice} tk</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">WhatsApp:</span>
                      <div className="flex items-center gap-2">
                        <span>{order.whatsappNumber}</span>
                        <button
                          onClick={() => copyToClipboard(order.whatsappNumber)}
                          className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-500"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Payment:</span>
                      <span>{order.paymentMethod}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Transaction ID:</span>
                      <div className="flex items-center gap-2">
                        <span>{order.transitionId}</span>
                        <button
                          onClick={() => copyToClipboard(order.transitionId)}
                          className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-500"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid md:grid-cols-6 lg:grid-cols-6 gap-4 mt-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Status:</span>
                      <span>{order.orderStatus}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-red-500">Date:</span>
                      <span>{new Date(order.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4 flex-wrap">
                    <button
                      onClick={() => changeStatus(index)}
                      disabled={["Completed", "Cancelled"].includes(order.orderStatus)}
                      className={`px-4 py-2 rounded-lg text-sm transition ${
                        ["Completed", "Cancelled"].includes(order.orderStatus)
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-blue-600 hover:bg-blue-500 text-white"
                      }`}
                    >
                      Change
                    </button>
                    <button
                      onClick={() => cancelOrder(index)}
                      disabled={["Completed", "Cancelled"].includes(order.orderStatus)}
                      className={`px-4 py-2 rounded-lg text-sm transition ${
                        ["Completed", "Cancelled"].includes(order.orderStatus)
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-500 text-white"
                      }`}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ClientsOrders;
