import React, { useEffect, useState } from "react";

const CompletedOrders = () => {
  const [records, setRecords] = useState([]);
  const [expandedOrders, setExpandedOrders] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortType, setSortType] = useState("all");

  // Parent Collapse Toggle
  const [showMain, setShowMain] = useState(false);

  useEffect(() => {
    const fetchCompletedOrders = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${import.meta.env.VITE_API_URL}/get/order-records`);  
        const data = await res.json();

        if (res.ok) {
          setRecords(data.records || []);
        } else {
          setError(data.error || "Failed to fetch completed orders");
        }
      } catch (e) {
        setError("Failed to fetch completed orders");
      } finally {
        setLoading(false);
      }
    };

    fetchCompletedOrders();
  }, []);

  const toggleOrderExpand = (id) => {
    setExpandedOrders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filterRecordsByDate = () => {
    const now = new Date();

    return records.filter((rec) => {
      const created = new Date(rec.createdAt);

      if (sortType === "day") {
        return (
          created.getDate() === now.getDate() &&
          created.getMonth() === now.getMonth() &&
          created.getFullYear() === now.getFullYear()
        );
      }

      if (sortType === "month") {
        return (
          created.getMonth() === now.getMonth() &&
          created.getFullYear() === now.getFullYear()
        );
      }

      if (sortType === "year") {
        return created.getFullYear() === now.getFullYear();
      }

      return true;
    });
  };

  const filteredRecords = filterRecordsByDate();

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  return (
    <div className="w-full">
      {/* -------- MAIN PARENT CARD -------- */}
      <div className="bg-white/10 border border-white/20 rounded-2xl shadow-lg p-4">

        {/* HEADER + COLLAPSE BUTTON */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-xl font-semibold">
            Completed Orders{" "}
            <span className="text-lime-500">({filteredRecords.length})</span>
          </p>

          {/* Parent Collapse Button */}
          <button
            onClick={() => setShowMain(!showMain)}
            className={`w-10 h-10 rounded-full text-white text-lg font-bold transition ${
              showMain ? "bg-red-600 hover:bg-red-500" : "bg-blue-600 hover:bg-blue-500"
            }`}
          >
            {showMain ? "-" : "+"}
          </button>
        </div>

        {/* -------- SHOW CONTENT ONLY IF MAIN EXPANDED -------- */}
        {showMain && (
          <>
            {/* SORT BOX */}
            <div className="mb-4">
              <select
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                className="px-3 py-2 rounded bg-white/20 text-white border border-white/30"
              >
                <option value="all">All Orders</option>
                <option value="day">Today</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>

            {/* LOADING / ERROR / EMPTY */}
            {loading ? (
              <p className="text-center text-slate-400 mt-4">Loading...</p>
            ) : error ? (
              <p className="text-center text-red-500 mt-4">{error}</p>
            ) : filteredRecords.length === 0 ? (
              <p className="text-center text-slate-400 mt-4">No completed orders.</p>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec._id}
                  className="bg-white/10 border border-white/20 rounded-2xl shadow-lg p-4 mb-4"
                >
                  {/* ORDER HEADER */}
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lg text-green-400">
                      {rec.userMail}
                    </span>

                    <span className="font-semibold text-white">
                      {rec.serviceName} ({rec.orderId})
                    </span>

                    <button
                      onClick={() => toggleOrderExpand(rec._id)}
                      className={`w-10 h-10 rounded-full text-white text-lg font-bold transition ${
                        expandedOrders[rec._id]
                          ? "bg-red-600 hover:bg-red-500"
                          : "bg-blue-600 hover:bg-blue-500"
                      }`}
                    >
                      {expandedOrders[rec._id] ? "-" : "+"}
                    </button>
                  </div>

                  {/* ORDER DETAILS (EXPANDED) */}
                  {expandedOrders[rec._id] && (
                    <div className="mt-4">

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-red-400 font-semibold">Order ID:</p>
                          <p>{rec.orderId}</p>
                        </div>
                        <div>
                          <p className="text-red-400 font-semibold">Service:</p>
                          <p>{rec.serviceName}</p>
                        </div>
                        <div>
                          <p className="text-red-400 font-semibold">Unit:</p>
                          <p>{rec.serviceUnit}</p>
                        </div>
                        <div>
                          <p className="text-red-400 font-semibold">Price:</p>
                          <p>{rec.servicePrice} tk</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-red-400 font-semibold">Transaction ID:</p>
                          <div className="flex gap-2 items-center">
                            <span>{rec.transitionId}</span>
                            <button
                              onClick={() => copyToClipboard(rec.transitionId)}
                              className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-500"
                            >
                              Copy
                            </button>
                          </div>
                        </div>

                        <div>
                          <p className="text-red-400 font-semibold">Email:</p>
                          <p>{rec.userMail}</p>
                        </div>

                        <div>
                          <p className="text-red-400 font-semibold">Completed At:</p>
                          <p>{new Date(rec.createdAt).toLocaleString()}</p>
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CompletedOrders;
