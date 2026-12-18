"use client";

import {
  Search,
  MapPin,
  Pencil,
  Trash2,
  Navigation,
  Calendar,
  Phone,
  User,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getLocations, deleteLocation } from "@/services/locationService";

export default function LocationTable({
  onEdit,
  refreshKey = 0,
  onDataChange,
}) {
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchLocations = async () => {
    try {
      setLoading(true);

      const result = await getLocations(search);

      setLocations(result.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch locations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLocations();
    }, 400);

    return () => clearTimeout(timer);
  }, [search, refreshKey]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this location?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const result = await deleteLocation(id);

      toast.success(result.message || "Location deleted successfully");

      await fetchLocations();
      onDataChange?.();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete location");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <section className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Location Records</h3>

          <p className="mt-1 text-sm text-gray-500">
            All saved location information
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
            />
          </div>

          <button
            onClick={fetchLocations}
            disabled={loading}
            className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
            title="Refresh records"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Phone</th>
              <th className="px-5 py-4">Location</th>
              <th className="px-5 py-4">Coordinates</th>
              <th className="px-5 py-4">Remark</th>
              <th className="px-5 py-4">Created At</th>
              <th className="px-5 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={7} className="py-16 text-center">
                  <Loader2
                    size={28}
                    className="mx-auto animate-spin text-blue-600"
                  />

                  <p className="mt-3 text-gray-500">Loading records...</p>
                </td>
              </tr>
            ) : locations.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center">
                  <MapPin size={35} className="mx-auto text-gray-300" />

                  <p className="mt-3 font-medium text-gray-600">
                    No locations found
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Add a new location to get started.
                  </p>
                </td>
              </tr>
            ) : (
              locations.map((item) => (
                <tr key={item._id} className="transition hover:bg-gray-50/80">
                  {/* Name */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <User size={17} />
                      </div>

                      <span className="font-semibold text-gray-800">
                        {item.name}
                      </span>
                    </div>
                  </td>

                  {/* Phone */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone size={15} className="text-gray-400" />
                      {item.phone}
                    </div>
                  </td>

                  {/* Location */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={15} className="text-gray-400" />
                      {item.location}
                    </div>
                  </td>

                  {/* Coordinates */}
                  <td className="px-5 py-4">
                    {item.latitude != null && item.longitude != null ? (
                      <a
                        href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-blue-600 hover:underline"
                      >
                        <Navigation size={15} />

                        <span>
                          {item.latitude}, {item.longitude}
                        </span>
                      </a>
                    ) : (
                      <span className="text-gray-400">Not available</span>
                    )}
                  </td>

                  {/* Remark */}
                  <td className="max-w-48 truncate px-5 py-4 text-gray-600">
                    {item.remark || "-"}
                  </td>

                  {/* Created At */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Calendar size={15} />
                      {formatDate(item.createdAt)}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onEdit(item)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        disabled={deletingId === item._id}
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                        title="Delete"
                      >
                        {deletingId === item._id ? (
                          <Loader2 size={17} className="animate-spin" />
                        ) : (
                          <Trash2 size={17} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 px-5 py-4">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-800">
            {locations.length}
          </span>{" "}
          records
        </p>
      </div>
    </section>
  );
}
