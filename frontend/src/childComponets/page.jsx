import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useLocation, useNavigate } from "react-router";
import { useSelector } from "react-redux";

const Page = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  // --- QUERY PARAMS ---
  const category = query.get("category") || "";
  const initialUnit = query.get("unit") || "";
  const initialIos = query.get("ios");
  const iosFilter = initialIos === null ? null : initialIos === "true";

  // --- STATE ---
  const [allProducts, setAllProducts] = useState([]);
  const [iosProducts, setIosProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentTitle, setCurrentTitle] = useState(category);

  const [serviceName, setServiceName] = useState("");
  const [unit, setUnit] = useState("");
  const [price, setPrice] = useState(0);
  const [selectedUnit, setSelectedUnit] = useState("");
  const [serviceId, setServiceId] = useState("");

  const [accountType, setAccountType] = useState("");
  const [uid, setUid] = useState("");
  const [gmail, setGmail] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");
  const [accountId, setAccountId] = useState("");
  const [finalPassword, setFinalPassword] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const [hasCoupon, setHasCoupon] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [discountedPrice, setDiscountedPrice] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // --- EFFECTS ---

  // Auto-set Gmail from logged-in user
  useEffect(() => {
    if (user?.email) setGmail(user.email);
  }, [user]);

  // Set accountId based on accountType
  useEffect(() => {
    if (accountType === "UID") setAccountId(uid);
    else setAccountId(gmail);
  }, [uid, gmail, accountType]);

  // Set final password based on accountType
  useEffect(() => {
    if (accountType === "EA Account") setFinalPassword(dob);
    else setFinalPassword(password);
  }, [password, dob, accountType]);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/getCategory/product/${category}`
        );
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();

        if (iosFilter === null) {
          setAllProducts(data.filter((i) => !i.ios));
          setIosProducts(data.filter((i) => i.ios));
          setCurrentTitle(category);
        } else {
          const filtered = iosFilter
            ? data.filter((i) => i.ios)
            : data.filter((i) => !i.ios);
          setFilteredProducts(filtered);
          setCurrentTitle(iosFilter ? `${category} (iOS)` : category);
        }
      } catch (err) {
        console.error(err);
        navigate("/error");
      } finally {
        setLoading(false);
      }
    };

    if (category) fetchProducts();
  }, [category, iosFilter, navigate]);

  // Auto-select product (initialUnit if provided, otherwise first product)
  useEffect(() => {
    let products = iosFilter === null ? allProducts.concat(iosProducts) : filteredProducts;
    if (products.length === 0) return;

    // Check if initialUnit exists
    if (initialUnit) {
      const initialProduct = products.find((item) => String(item.unit) === initialUnit);
      if (initialProduct) {
        handleSelect(initialProduct);
        return;
      }
    }

    // Otherwise select first product
    if (!selectedUnit) {
      handleSelect(products[0]);
    }
  }, [allProducts, iosProducts, filteredProducts, selectedUnit, iosFilter, initialUnit]);

  // --- HANDLERS ---

  const handleSelect = (item) => {
    setSelectedUnit(String(item.unit));
    setUnit(String(item.unit));
    setPrice(item.price);
    setServiceName(item.ios ? `${item.productName} (iOS)` : item.productName);
    setServiceId(item.id);
    setDiscountedPrice(item.price);
  };

  const handleCouponCheck = async () => {
    if (!coupon.trim()) {
      setErrorMessage("Enter a valid coupon code!");
      setDiscountedPrice(price);
      return;
    }
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/get/coupon/${coupon}`);
      if (!res.ok) throw new Error("Coupon not found");
      const data = await res.json();
      const discount = data.coupon.discount || 0;
      setDiscountedPrice(price - (price * discount) / 100);
      setErrorMessage("");
    } catch (err) {
      console.error(err);
      setErrorMessage(err.message || "Failed to apply coupon");
      setDiscountedPrice(price);
    }
  };

  const storeOrderInLocalStorage = () => {
    const orderDetails = {
      userEmail: user?.email || "",
      serviceName,
      serviceId,
      unit,
      accountType,
      accountId,
      accountPassword: finalPassword,
      whatsapp,
    };
    localStorage.setItem("orderDetails", JSON.stringify(orderDetails));
    console.log("Stored orderDetails:", JSON.parse(localStorage.getItem("orderDetails")));
  };

  const handleCheckout = () => {
    setErrorMessage("");

    if (!whatsapp || whatsapp.length !== 14) {
      setErrorMessage("Enter a valid WhatsApp number!");
      return;
    }

    if (accountType !== "UID") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!gmail || !emailRegex.test(gmail)) {
        setErrorMessage("Enter a valid email address!");
        return;
      }
    }

    if (!serviceName || !accountType || !unit || !price) {
      setErrorMessage("All fields are required!");
      return;
    }

    if (hasCoupon && coupon.trim() === "") {
      setErrorMessage("Enter a valid coupon or disable coupon field");
      return;
    }

    setShowPopup(true);
  };

  const closePopup = () => setShowPopup(false);

  const handleConfirm = async () => {
    try {
      storeOrderInLocalStorage();

      const data = {
        cus_name: user.displayName,
        cus_email: user.email,
        amount: discountedPrice,
        redirect_url: `${import.meta.env.VITE_ZINI_PAY_HOST}/confirm`,
        cancel_url: `${import.meta.env.VITE_ZINI_PAY_HOST}/cancel`,

        metadata: {
          phone: whatsapp,
          serviceName,
          serviceId,
          accountType,
          accountId,
          password: finalPassword,
          unit,
          coupon: coupon || "NO COUPON",
        },
      };

      const response = await fetch("https://api.zinipay.com/v1/payment/create", {
        method: "POST",
        headers: {
          "zini-api-key": import.meta.env.VITE_ZINI_PAY_API,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("Payment Response:", result);

      if (result?.payment_url) window.location.href = result.payment_url;

      closePopup();
    } catch (err) {
      console.error("Error occurred:", err);
    }
  };

  // --- RENDER ---

  if (loading) return <h1 className="text-white text-center mt-10">Loading...</h1>;

  const noProducts =
    (iosFilter === null && allProducts.length + iosProducts.length === 0) ||
    (iosFilter !== null && filteredProducts.length === 0);

  if (noProducts) return <h1 className="text-white text-center mt-10">No products found</h1>;

  const renderProductSection = (title, products) => (
    <div className="w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 rounded-2xl shadow-lg border border-white/10 pb-5 mb-6">
      <h1 className="text-3xl font-extrabold mt-4 ml-3">
        {title}
        <span className="block h-1 w-64 bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full mt-1"></span>
      </h1>
      <div className="grid grid-cols-3 md:grid-cols-4 2xl:grid-cols-6 gap-y-3 mt-6 ml-4">
        {products.map((item) => (
          <button
            key={item._id}
            onClick={() => handleSelect(item)}
            className={`w-[100px] md:w-[120px] lg:w-[180px] h-[55px] rounded-xl text-white border border-blue-400/40 shadow-md flex justify-center items-center lg:text-lg
              ${selectedUnit === String(item.unit) ? "bg-blue-600 shadow-blue-500/50" : "bg-slate-800/60 hover:bg-blue-700"}`}
          >
            {item.unit}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <Navbar />
      <div className="w-[97%] flex flex-col md:flex-row gap-3 mx-auto mt-5">
        {/* LEFT SIDE */}
        <div className="w-full md:w-[70%] flex flex-col">
          {iosFilter === null ? (
            <>
              {allProducts.length > 0 && renderProductSection(category, allProducts)}
              {iosProducts.length > 0 && renderProductSection(`${category} (iOS)`, iosProducts)}
            </>
          ) : (
            renderProductSection(currentTitle, filteredProducts)
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-[30%] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 rounded-2xl shadow-lg border border-white/10">
          <div className="px-4 pb-6">
            <h1 className="text-3xl font-extrabold mt-4 ml-1">
              Order Info
              <span className="block h-1 w-36 bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full mt-1"></span>
            </h1>

            {/* SERVICE NAME */}
            <div className="mt-4">
              <label>Service Name:</label>
              <input type="text" readOnly value={serviceName} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
            </div>

            {/* ACCOUNT TYPE */}
            <div className="mt-4">
              <label>Account Type:</label>
              <select value={accountType} onChange={(e) => setAccountType(e.target.value)} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-blue-800 text-white">
                <option value="">Select account type</option>
                <option value="UID">UID</option>
                <option value="EA Account">EA Account</option>
                <option value="Facebook">Facebook</option>
                <option value="Gmail">Gmail</option>
                <option value="Twitter">Twitter</option>
                <option value="VK">VK</option>
                <option value="Konami">Konami</option>
                <option value="Activation Account">Activation Account</option>
                <option value="Supercell mail">Supercell mail</option>
              </select>
            </div>

            {/* CONDITIONAL INPUTS */}
            {accountType === "UID" && (
              <div className="mt-4">
                <label>UID:</label>
                <input type="text" value={uid} onChange={(e) => setUid(e.target.value)} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
              </div>
            )}

            {accountType === "EA Account" && (
              <>
                <div className="mt-4">
                  <label>Email:</label>
                  <input type="email" value={gmail} onChange={(e) => setGmail(e.target.value)} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
                </div>
                <div className="mt-4">
                  <label>Date of Birth:</label>
                  <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
                </div>
              </>
            )}

            {accountType && accountType !== "UID" && accountType !== "EA Account" && (
              <>
                <div className="mt-4">
                  <label>Email:</label>
                  <input type="email" value={gmail} onChange={(e) => setGmail(e.target.value)} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
                </div>
                <div className="mt-4">
                  <label>Password:</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
                </div>
              </>
            )}

            {/* WHATSAPP */}
            <div className="mt-4">
              <label>WhatsApp Number:</label>
              <input
                type="tel"
                maxLength={14}
                value={whatsapp}
                onChange={(e) => {
                  let digits = e.target.value.replace(/\D/g, "");
                  if (!digits.startsWith("880")) digits = "880" + digits.replace(/^0+/, "");
                  digits = digits.slice(0, 13);
                  setWhatsapp("+" + digits);
                }}
                className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white"
              />
            </div>

            {/* COUPON */}
            <div className="mt-4 flex items-center justify-between">
              <label className="font-semibold">Have Coupon?</label>
              <button onClick={() => { setHasCoupon(!hasCoupon); setDiscountedPrice(price); }} className="px-3 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 text-white">{hasCoupon ? "Remove" : "Add"}</button>
            </div>

            {hasCoupon && (
              <div className="mt-4 flex gap-2 items-center">
                <input type="text" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Enter coupon" className="flex-1 w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
                <button onClick={handleCouponCheck} className="px-4 py-3 bg-green-600 hover:bg-green-500 rounded-lg text-white mt-6">Apply</button>
              </div>
            )}

            {/* UNIT & PRICE */}
            <div className="w-full flex gap-3 mt-4">
              <div className="w-1/2">
                <label>Unit:</label>
                <input type="text" readOnly value={unit} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
              </div>
              <div className="w-1/2">
                <label>Price (tk):</label>
                <input type="text" readOnly value={discountedPrice} className="w-full px-4 py-3 mt-1 rounded-lg border border-white/20 bg-white/5 text-white" />
              </div>
            </div>

            {errorMessage && <p className="text-red-600 text-center font-semibold mt-3">{errorMessage}</p>}

            <button onClick={handleCheckout} className="block w-[80%] mx-auto mt-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-lg shadow-lg">Confirm Checkout</button>
          </div>
        </div>
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Confirm Your Payment</h2>
            <div className="text-gray-800 dark:text-gray-200 space-y-2 mb-4">
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Service:</strong> {serviceName}</p>
              <p><strong>Account Type:</strong> {accountType}</p>
              {accountType === "UID" ? <p><strong>UID:</strong> {accountId}</p> : <p><strong>Email:</strong> {accountId}</p>}
              {dob && accountType === "EA Account" && <p><strong>Date of Birth:</strong> {dob}</p>}
              {finalPassword && accountType !== "EA Account" && accountType !== "UID" && <p><strong>Password:</strong> {finalPassword}</p>}
              <p><strong>Unit:</strong> {unit}</p>
              <p><strong>Original Price:</strong> {price} tk</p>
              <p><strong>Payable Price:</strong> {discountedPrice} tk</p>
              <p><strong>WhatsApp:</strong> {whatsapp}</p>
              {hasCoupon && <p><strong>Coupon:</strong> {coupon}</p>}
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={closePopup} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 text-black">Cancel</button>
              <button onClick={handleConfirm} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Confirm Payment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
