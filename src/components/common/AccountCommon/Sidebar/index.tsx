import { FiUser, FiHome } from "react-icons/fi";
import React from "react";

interface SidebarProps {
  activeTab: "form" | "orders";
  setActiveTab: (tab: "form" | "orders") => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full max-w-[320px] h-auto space-y-4">
      <h2 className="text-lg font-bold text-gray-900">Hesabım</h2>

      <div className="space-y-3">
        <button
          onClick={() => setActiveTab("form")}
          className={`flex items-center gap-2 font-semibold ${
            activeTab === "form" ? "text-[#5BC156]" : "text-gray-700"
          }`}
        >
          <FiUser />
          <span>Hesab məlumatlarım</span>
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          className={`flex items-center gap-2 font-semibold ${
            activeTab === "orders" ? "text-[#5BC156]" : "text-gray-700"
          }`}
        >
          <FiHome />
          <span>Sifarişlərim</span>
        </button>
      </div>
    </div>
  );
}
