import React, { useState } from "react";
import axios from "axios";

const ProfileForm = ({ profile, refreshProfile }) => {
  const [formData, setFormData] = useState({
    name: profile?.name || "",
    address: profile?.address || "",
    age: profile?.age || "",
    gender: profile?.gender || "",
  });

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (profile) {
        await axios.put("http://localhost:3005/api/v1/profile", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Profile updated successfully");
      } else {
        await axios.post("http://localhost:3005/api/v1/profile", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Profile created successfully");
      }
      refreshProfile();
    } catch (err) {
      console.error(err);
      alert("Failed to save profile");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg space-y-4"
    >
      <h2 className="text-xl font-semibold text-blue-700 text-center">
        {profile ? "Edit Your Profile" : "Create Your Profile"}
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md"
      />

      <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md"
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md"
      />

      <select
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-md"
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        {profile ? "Update Profile" : "Create Profile"}
      </button>
    </form>
  );
};

export default ProfileForm;
