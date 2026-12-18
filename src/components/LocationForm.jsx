"use client";

import { useState, useEffect } from "react";
import {
  MapPin,
  Navigation,
  User,
  Phone,
  LocateFixed,
  Loader2,
  Save,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

const initialForm = {
  name: "",
  phone: "",
  location: "",
  latitude: "",
  longitude: "",
  remark: "",
};

export default function LocationForm({ onSuccess, editingData, onCancelEdit }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported");
      return;
    }

    setGpsLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString(),
        }));

        setGpsLoading(false);
        toast.success("Coordinates fetched successfully");
      },
      (error) => {
        setGpsLoading(false);
        toast.error(error.message || "Unable to get location");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.location.trim()) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!/^\d{10}$/.test(form.phone.trim())) {
      toast.error("Enter a valid 10-digit phone number");
      return;
    }

    const latitude = form.latitude.trim() === "" ? null : Number(form.latitude);

    const longitude =
      form.longitude.trim() === "" ? null : Number(form.longitude);

    if (
      (latitude !== null && !Number.isFinite(latitude)) ||
      (longitude !== null && !Number.isFinite(longitude)) ||
      (latitude !== null && (latitude < -90 || latitude > 90)) ||
      (longitude !== null && (longitude < -180 || longitude > 180))
    ) {
      toast.error("Enter valid latitude and longitude");
      return;
    }

    const payload = {
      ...form,
      latitude,
      longitude,
    };

    try {
      setLoading(true);

      const url = editingData
        ? `/api/locations/${editingData._id}`
        : "/api/locations";

      const response = await fetch(url, {
        method: editingData ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      toast.success(result.message);

      setForm(initialForm);

      onSuccess?.();
      onCancelEdit?.();
    } catch (error) {
      toast.error(error.message || "Failed to save location");
    } finally {
      setLoading(false);
    }
  };

  // Load data when editing
  useEffect(() => {
    if (editingData) {
      setForm({
        name: editingData.name || "",
        phone: editingData.phone || "",
        location: editingData.location || "",
        latitude: editingData.latitude?.toString() || "",
        longitude: editingData.longitude?.toString() || "",
        remark: editingData.remark || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [editingData]);

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Name <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm focus:border-blue-500"
              required
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Phone Number <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter 10 digit phone number"
              maxLength={10}
              className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm focus:border-blue-500"
              required
            />
          </div>
        </div>

        {/* Location */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Location <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Enter location / address"
              className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm focus:border-blue-500"
              required
            />
          </div>
        </div>

        {/* Latitude */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Latitude
          </label>

          <input
            name="latitude"
            type="number"
            step="any"
            value={form.latitude}
            onChange={handleChange}
            placeholder="e.g. 26.9124"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-blue-500"
          />
        </div>

        {/* Longitude */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Longitude
          </label>

          <input
            name="longitude"
            type="number"
            step="any"
            value={form.longitude}
            onChange={handleChange}
            placeholder="e.g. 75.7873"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-blue-500"
          />
        </div>

        {/* GPS */}
        <div className="md:col-span-2">
          <button
            type="button"
            onClick={getCurrentLocation}
            disabled={gpsLoading}
            className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-100 disabled:opacity-60"
          >
            {gpsLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <LocateFixed size={18} />
            )}

            {gpsLoading ? "Getting Location..." : "Get Current Location"}
          </button>
        </div>

        {/* Remark */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Remark
          </label>

          <textarea
            name="remark"
            rows={3}
            value={form.remark}
            onChange={handleChange}
            placeholder="Enter additional remarks..."
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-blue-500"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
        {editingData && (
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              onCancelEdit?.();
            }}
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600"
          >
            <X size={17} />
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Save size={18} />
          )}

          {loading
            ? "Saving..."
            : editingData
              ? "Update Location"
              : "Save Location"}
        </button>
      </div>
    </form>
  );
}
