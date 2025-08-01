"use client";
import React, { useState } from "react";
import Navbar from "@/components/custom/Navbar";
import { Sidebar } from "@/components/common/AccountCommon";
import AccountForm from "@/components/common/AccountCommon/AccountForm";
import AccountOrder from "@/components/common/AccountCommon/AccountOrder";
import "../globals.css";

const Account = () => {
  const [activeTab, setActiveTab] = useState<"form" | "orders">("form");

  return (
    <>
      <div className=" bg-[var(--background)]">
        <div className="w-full bg-white">
          <div className=" mx-auto">
            <Navbar />
          </div>
        </div>
        <div className="flex gap-5 mx-auto px-5 py-10 items-start">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="flex-1">
            {activeTab === "form" ? <AccountForm /> : <AccountOrder />}
          </div>
        </div>
      </div>
    </>
  );
};

export default Account;
