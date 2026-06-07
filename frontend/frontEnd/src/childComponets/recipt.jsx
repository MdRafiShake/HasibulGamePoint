import React, { forwardRef } from "react";

// forwardRef allows us to pass a ref to this component for PDF generation
const Receipt = forwardRef(({ order }, ref) => {
  if (!order) return null;

  const labelStyle = {
    color: "#1E40AF", // Blue for labels
    fontWeight: "bold",
  };

  const valueStyle = {
    color: "#334155", // Dark slate for values
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#F3F4F6", // light page background
      }}
    >
      <div
        ref={ref}
        style={{
          width: "420px",
          padding: "25px",
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#fff",
          color: "#000",
          border: "1px solid #CBD5E1",
          borderRadius: "12px",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
        }}
      >
        {/* Watermark logo */}
        <img
          src="../public/hgplogo.jpg"
          alt="watermark"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "220px",
            height: "220px",
            objectFit: "cover",
            borderRadius: "50%",
            opacity: 0.1,
            transform: "translate(-50%, -50%)",
            zIndex: 0,
          }}
        />

        {/* Header */}
        <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              marginBottom: "10px",
            }}
          >
            <img
              src="../public/hgplogo.jpg"
              alt="logo"
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #1E40AF",
              }}
            />
            <h1 style={{ margin: 0, fontSize: "22px", color: "#1E3A8A" }}>
              Hasibul Game Point
            </h1>
          </div>
          <h2
            style={{
              margin: "0 0 20px 0",
              fontSize: "18px",
              color: "#475569",
              borderBottom: "1px solid #E2E8F0",
              paddingBottom: "8px",
            }}
          >
            Order Receipt
          </h2>
        </div>

        {/* Order details table */}
        <div style={{ position: "relative", zIndex: 1 }}>
          {[
            ["Order ID", order.orderId],
            ["Product", order.serviceName || order.productName],
            ["Unit", order.serviceUnit || order.productUnit],
            ["Price", `${order.servicePrice || order.price} tk`],
            ["Transaction ID", order.transitionId || order.transitionID],
            [
              "Date",
              new Date(order.createdAt || order.confirmationDate).toLocaleString(),
            ],
          ].map(([label, value], index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: index !== 5 ? "1px dashed #E2E8F0" : "none",
              }}
            >
              <span style={labelStyle}>{label}:</span>
              <span style={valueStyle}>{value}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
            fontWeight: "bold",
            color: "#BF092F",
          }}
        >
          Thank you for your purchase!
        </div>
      </div>
    </div>
  );
});

export default Receipt;
