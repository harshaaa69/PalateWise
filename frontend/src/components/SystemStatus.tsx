"use client";

import { useEffect, useState } from "react";
import {
  getBackendHealth,
  getDatabaseHealth,
} from "@/services/api";

type Status = "Checking" | "Connected" | "Disconnected";

async function fetchSystemStatus() {
  const [backendResult, databaseResult] = await Promise.allSettled([
    getBackendHealth(),
    getDatabaseHealth(),
  ]);

  const backend: Status =
    backendResult.status === "fulfilled" &&
    backendResult.value.status === "healthy"
      ? "Connected"
      : "Disconnected";

  const database: Status =
    databaseResult.status === "fulfilled" &&
    databaseResult.value.status === "healthy" &&
    databaseResult.value.connection === "active"
      ? "Connected"
      : "Disconnected";

  return { backend, database };
}

export default function SystemStatus() {
  const [backend, setBackend] = useState<Status>("Checking");
  const [database, setDatabase] = useState<Status>("Checking");

  useEffect(() => {
    let active = true;

    void fetchSystemStatus().then((result) => {
      if (active) {
        setBackend(result.backend);
        setDatabase(result.database);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  async function checkStatus() {
    setBackend("Checking");
    setDatabase("Checking");

    const result = await fetchSystemStatus();

    setBackend(result.backend);
    setDatabase(result.database);
  }

  const services = [
    { name: "Frontend", status: "Connected" },
    { name: "Backend API", status: backend },
    { name: "PostgreSQL", status: database },
  ];

  return (
    <section className="mt-10 w-full max-w-md rounded-xl border border-neutral-200 p-6">
      <h2 className="mb-5 text-xl font-semibold">
        System Status
      </h2>

      <div className="space-y-4">
        {services.map((service) => (
          <div
            key={service.name}
            className="flex items-center justify-between"
          >
            <span className="text-neutral-700">
              {service.name}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                service.status === "Connected"
                  ? "bg-green-100 text-green-700"
                  : service.status === "Checking"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
              }`}
            >
              {service.status}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={checkStatus}
        disabled={
          backend === "Checking" || database === "Checking"
        }
        className="mt-6 w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white disabled:opacity-50"
      >
        Refresh Status
      </button>
    </section>
  );
}