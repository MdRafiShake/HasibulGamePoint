import React, { useEffect, useState } from "react";
import { CheckCircle, XCircle } from "lucide-react";
import { Link, useLocation } from "react-router";

const PaymentConfirmation = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  // Get invoiceId from URL ?invoiceId=xxxx
  const invoiceId = searchParams.get("invoiceId");

  const [loading, setLoading] = useState(true);
  const [paymentData, setPaymentData] = useState(null);
  const [error, setError] = useState(null);
  const [fadeIn, setFadeIn] = useState(false);

  // Load saved order from localStorage
  const savedOrder = JSON.parse(localStorage.getItem("orderDetails"));

  useEffect(() => {
    if (!invoiceId) {
      setError("No invoice ID provided in URL");
      setLoading(false);
      return;
    }

    setTimeout(() => setFadeIn(true), 100);

    const verifyPayment = async () => {
      try {
        const response = await fetch("https://api.zinipay.com/v1/payment/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "zini-api-key": import.meta.env.VITE_ZINI_PAY_API,
          },
          body: JSON.stringify({ invoiceId }),
        });

        const result = await response.json();


        if (result.status === "COMPLETED") {
          setPaymentData(result);
          createOrder(result);
        } else {
          setError(result.message || "Payment verification failed");
        }
      } catch (err) {
        setError(err.message || "Error verifying payment");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [invoiceId]);

  // Create order in backend
  const createOrder = async (paymentInfo) => {
    if (!savedOrder) {
      console.error("No order details in localStorage");
      return;
    }

    if (!paymentInfo) {
      console.error("Payment info missing");
      return;
    }

    // Correct amount mapping based on Zinipay structure
    

    const orderData = {
      userMail: savedOrder.userEmail,
      serviceName: savedOrder.serviceName,
      serviceID: savedOrder.serviceId,
      accountType: savedOrder.accountType,
      accountId: savedOrder.accountId,
      accountPassword: savedOrder.accountPassword,
      serviceUnit: savedOrder.unit,
      servicePrice: paymentInfo.amount,
      whatsappNumber: savedOrder.whatsapp,
      paymentMethod: paymentInfo.payment_method,
      transitionId: paymentInfo.transaction_id,
      orderStatus: "Pending",
    };

  

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/create/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (response.ok) {
  
        localStorage.removeItem("orderDetails");
      } else {
        console.error("Error creating order:", result.error);
      }
    } catch (err) {

      console.error("Fetch error:", err);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 px-4">
      <div
        className={`bg-gray-800 text-white p-8 rounded-2xl shadow-xl max-w-md w-full transform transition-all duration-700 ${
          fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        <div className="flex flex-col items-center text-center">
          {loading ? (
            <p className="text-gray-300">Verifying payment...</p>
          ) : error ? (
            <>
              <XCircle size={70} className="text-red-500 mb-4" />
              <h1 className="text-3xl font-bold mb-2">Payment Failed!</h1>
              <p className="text-gray-300 mb-6">{error}</p>
            </>
          ) : paymentData ? (
            <>
              <CheckCircle size={70} className="text-green-400 mb-4" />
              <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
              <p className="text-gray-300 mb-6">
                Your payment has been confirmed. Thank you for your order!
              </p>

              <div className="bg-gray-700 w-full rounded-xl p-4 mb-6">
                <p className="mb-2">
                  <span className="text-gray-400">Transaction ID:</span>
                  <br />
                  <span className="font-mono text-green-300">
                    {paymentData.transactionId ||
                      paymentData.payment?.transactionId}
                  </span>
                </p>

                <p className="mb-2">
                  <span className="text-gray-400">Service:</span>
                  <br />
                  <span className="font-semibold">{savedOrder?.serviceName}</span>
                </p>

                <p className="mb-2">
                  <span className="text-gray-400">Unit:</span>
                  <br />
                  <span className="font-semibold">{savedOrder?.unit}</span>
                </p>

                <p className="mb-2">
                  <span className="text-gray-400">Amount Paid:</span>
                  <br />
                  <span className="font-semibold">
                    {paymentData.amount ||
                      paymentData.payment?.amount ||
                      paymentData.totalAmount}{" "}
                    BDT
                  </span>
                </p>

                <p className="mb-2">
                  <span className="text-gray-400">WhatsApp:</span>
                  <br />
                  <span className="font-semibold">{savedOrder?.whatsapp}</span>
                </p>

                {savedOrder?.coupon && (
                  <p className="mb-2">
                    <span className="text-gray-400">Coupon:</span>
                    <br />
                    <span className="font-semibold">{savedOrder.coupon}</span>
                  </p>
                )}
              </div>
            </>
          ) : (
            <p className="text-gray-300">No payment data available</p>
          )}

          <Link
            to="/"
            className="mt-4 inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl text-lg font-semibold transition-all duration-300"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
