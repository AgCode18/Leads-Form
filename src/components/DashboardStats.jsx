
"use client";

import { MapPin, Users, Navigation } from "lucide-react";

export default function DashboardStats({ locations = [] }) {
  const totalLocations = locations.length;

  const totalContacts = new Set(
    locations.map((item) => item.phone)
  ).size;

  const coordinatesAdded = locations.filter(
    (item) =>
      item.latitude !== null &&
      item.latitude !== undefined &&
      item.longitude !== null &&
      item.longitude !== undefined
  ).length;

  const stats = [
    {
      title: "Total Locations",
      value: totalLocations,
      icon: MapPin,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Contacts",
      value: totalContacts,
      icon: Users,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Coordinates Added",
      value: coordinatesAdded,
      icon: Navigation,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {item.title}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-gray-800">
                  {item.value}
                </h3>
              </div>

              <div className={`rounded-xl p-4 ${item.color}`}>
                <Icon size={25} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
