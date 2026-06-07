import { updateProfile } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { auth } from "../Auth/auth";
import { useNavigate } from "react-router";

const ProfileInfo = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(""); // for messages

  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;

      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/users?email=${user.email}`
        );

        if (!res.ok) return;

        const data = await res.json();

        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
      } catch (err) {
        console.error("Internal Error. Please contact support. Error:", err);
        navigate("/error");
      }
    };

    fetchUserData();
  }, [user]);

  const formatPhone = (input) => {
    let digits = input.replace(/\D/g, "");
    if (!digits.startsWith("880")) {
      digits = "880" + digits.replace(/^0+/, "");
    }
    return "+" + digits.slice(0, 13);
  };

  const handleSave = async () => {
    if (!name || !phone) {
      setMessage("Please fill in all fields!");
      return;
    }

    const formattedPhone = formatPhone(phone);

    try {
      await updateProfile(auth.currentUser, { displayName: name });

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/updateuser/${email}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone: formattedPhone }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Update failed:", data.message || data.error);
        navigate("/error");
        return;
      }

      setPhone(formattedPhone);
      setIsEditing(false);
      setMessage(""); // clear message after successful save
    } catch (err) {
      console.error("Error updating user:", err);
      navigate("/error");
    }
  };

  return (
    <div className="w-[97%] 2xl:max-w-[2000px] mx-auto min-h-[200px] md:min-h-[300px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 mt-[15px] rounded-2xl shadow-lg overflow-hidden border border-white/10 p-6">
      <h2 className="text-2xl font-bold text-center mb-4">Profile Info</h2>

      {message && (
        <p className="text-center text-red-500 font-semibold mb-3">{message}</p>
      )}

      {isEditing ? (
        <div className="space-y-3">
          <input
            type="email"
            value={email}
            readOnly
            className="w-full px-3 py-2 rounded-lg bg-slate-500 border border-slate-700 focus:outline-none"
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none"
            placeholder="Enter Name"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none"
            placeholder="+880XXXXXXXXXX"
          />
          <div className="flex justify-center items-center gap-4">
            <button
              onClick={handleSave}
              className="w-[150px] mt-3 py-3 bg-green-600 hover:bg-green-700 rounded-xl transition duration-300"
            >
              Save Info
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setMessage(""); // clear message on cancel
                
                window.location.reload();

              }}
              className="w-[150px] mt-3 py-3 bg-gray-600 hover:bg-gray-700 rounded-xl transition duration-300"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p>
            <span className="font-semibold">Name:</span> {name}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {email}
          </p>
          <p>
            <span className="font-semibold">Mobile:</span> {phone}
          </p>
          <div className="w-full flex justify-center items-center">
            <button
              onClick={() => setIsEditing(true)}
              className="w-[150px] mt-3 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition duration-300"
            >
              Change Info
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileInfo;
