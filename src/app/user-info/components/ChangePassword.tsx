import React, { useState } from "react";
import { FaUser, FaLock, FaBuilding, FaEye, FaEyeSlash } from "react-icons/fa";
import Image from "next/image";

type TabType = "personal" | "password" | "withdraw";

interface TabProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

function TabNavigation({ activeTab, setActiveTab }: TabProps) {
  const tabs = [
    { key: "personal", label: "Personal Information", icon: <FaUser className="w-4 h-4" /> },
    { key: "password", label: "Change Password", icon: <FaLock className="w-4 h-4" /> },
    { key: "withdraw", label: "Withdraw Account", icon: <FaBuilding className="w-4 h-4" /> },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => setActiveTab(tab.key as TabType)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeTab === tab.key
              ? "bg-yellow-500/20 text-yellow-400"
              : "text-gray-300 hover:bg-gray-700"
            }`}
        >
          {tab.icon}
          <span className="font-medium">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function ChangePassword() {
  const [activeTab, setActiveTab] = useState<TabType>("password");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Password change submitted:", formData);
  };

  return (
    <div>
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-300 min-w-[140px]">
              <Image
                src="https://cdn-du.testingsystem.xyz/asset/icons/lock.svg"
                alt="lock"
                width={16}
                height={16}
                className="text-yellow-100"
              />
              <span className="text-sm">Current Password</span>
            </div>
            <div className="flex-1 relative">
              <input
                type={showCurrentPassword ? "text" : "password"}
                value={formData.currentPassword}
                onChange={(e) => handleInputChange("currentPassword", e.target.value)}
                className="w-full bg-gray-700 rounded-lg px-4 py-3 text-white pr-10"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showCurrentPassword ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-300 min-w-[140px]">
              <Image
                src="https://cdn-du.testingsystem.xyz/asset/icons/lock.svg"
                alt="lock"
                width={16}
                height={16}
                className="text-yellow-100"
              />
              <span className="text-sm">New Password</span>
            </div>
            <div className="flex-1 relative">
              <input
                type={showNewPassword ? "text" : "password"}
                value={formData.newPassword}
                onChange={(e) => handleInputChange("newPassword", e.target.value)}
                className="w-full bg-gray-700 rounded-lg px-4 py-3 text-white pr-10"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showNewPassword ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-300 min-w-[140px]">
              <Image
                src="https://cdn-du.testingsystem.xyz/asset/icons/lock.svg"
                alt="lock"
                width={16}
                height={16}
                className="text-yellow-100"
              />
              <span className="text-sm">Confirm Password</span>
            </div>
            <div className="flex-1 relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                className="w-full bg-gray-700 rounded-lg px-4 py-3 text-white pr-10"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showConfirmPassword ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Change Password
          </button>
        </div>
      </form>
    </div>
  );
} 