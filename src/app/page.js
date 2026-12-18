"use client";

import { useState, useEffect } from "react";
import {
  MapPin,
  Bell,
  LayoutDashboard,
  Map,
  Settings,
  ChevronDown,
  Plus,
  X,
} from "lucide-react";

import LocationForm from "@/components/LocationForm";
import LocationTable from "@/components/LocationTable";
import DashboardStats from "@/components/DashboardStats";
import { getLocations } from "@/services/locationService";
import toast from "react-hot-toast";

export default function Home() {
  const [locations, setLocations] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingData, setEditingData] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const result = await getLocations();
      setLocations(result.data || []);
    } catch (error) {
      toast.error("Failed to load dashboard statistics");
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [refreshKey]);

  const handleSuccess = () => {
    setEditingData(null);
    setFormOpen(false);
    setRefreshKey((prev) => prev + 1);
  };

  const handleEdit = (item) => {
    setEditingData(item);
    setFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingData(null);
    setFormOpen(true);
  };

  const handleCancel = () => {
    setEditingData(null);
    setFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 bg-[#17243a] text-white lg:block">
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="rounded-lg bg-blue-600 p-2">
            <MapPin size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold">LocationHub</h1>
            <p className="text-xs text-gray-400">Management System</p>
          </div>
        </div>

        <div className="p-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
            Menu
          </p>

          <div className="flex items-center gap-3 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium">
            <LayoutDashboard size={19} />
            Dashboard
          </div>

        </div>

        <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-white/5 p-4">
          <p className="text-sm font-semibold">LocationHub</p>
          <p className="mt-1 text-xs text-gray-400">
            Manage your location records easily.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64">
        {/* Header */}
        <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-5 md:px-8">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Dashboard</h2>

            <p className="text-xs text-gray-500">
              Manage all your location records
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100">
              <Bell size={20} />
            </button>

            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                A
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-800">Admin</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>

              <ChevronDown size={16} className="text-gray-500" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="space-y-7 p-5 md:p-8">
          {/* Welcome */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Welcome Back, Admin!
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Here's what's happening with your locations today.
              </p>
            </div>

            <button
              onClick={handleAddNew}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              <Plus size={18} />
              Add New Location
            </button>
          </div>

          {/* Statistics */}
          <DashboardStats locations={locations} />

          {/* Location Records */}
          <LocationTable
            onEdit={handleEdit}
            refreshKey={refreshKey}
            onDataChange={() => setRefreshKey((prev) => prev + 1)}
          />
        </div>
      </main>

      {/* Add / Edit Location Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={handleCancel}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <MapPin size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    {editingData ? "Edit Location" : "Add New Location"}
                  </h3>

                  <p className="text-xs text-gray-500">
                    Enter location details below.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <LocationForm
              editingData={editingData}
              onSuccess={handleSuccess}
              onCancelEdit={handleCancel}
            />
          </div>
        </div>
      )}
    </div>
  );
}
