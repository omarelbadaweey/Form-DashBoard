import { useState } from "react";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <section className="text-white  p-4">
      <h1 className="text-3xl text-[#065C5C] font-bold mb-6">Settings</h1>

      <div className="space-y-4">
        {/* Profile */}
        <div className="flex items-center justify-between bg-[#065C5C] p-4 rounded-2xl shadow">
          <div>
            <h2 className="text-xl font-bold">Profile</h2>
            <p className="text-sm text-gray-100">Manage your account info</p>
          </div>
          <button className="cursor-pointer px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl">
            Edit
          </button>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between bg-[#065C5C] p-4 rounded-2xl shadow">
          <div>
            <h2 className="text-xl font-bold">Notifications</h2>
            <p className="text-sm text-gray-100">Enable or disable alerts</p>
          </div>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
            <div className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
              notifications ? "bg-blue-600" : "bg-gray-600"
            }`}>
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  notifications ? "translate-x-6" : ""
                }`}
              />
            </div>
          </label>
        </div>

        {/* Privacy */}
        <div className="flex items-center justify-between bg-[#065C5C] p-4 rounded-2xl shadow">
          <div>
            <h2 className="text-xl font-bold">Privacy</h2>
            <p className="text-sm text-gray-100">Control your privacy options</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 cursor-pointer rounded-xl">
            Open
          </button>
        </div>

        {/* Language */}
        <div className="flex items-center justify-between bg-[#065C5C] p-4 rounded-2xl shadow">
          <div>
            <h2 className="text-xl font-bold">Language</h2>
            <p className="text-sm text-gray-100">Choose app language</p>
          </div>
          <select className="bg-neutral-700 p-2 rounded-xl">
            <option>English</option>
            <option>العربية</option>
          </select>
        </div>

        {/* Appearance */}
        <div className="flex items-center justify-between bg-[#065C5C] p-4 rounded-2xl shadow">
          <div>
            <h2 className="text-xl font-bold">Appearance</h2>
            <p className="text-sm text-gray-100">Dark or Light mode</p>
          </div>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <div className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
              darkMode ? "bg-blue-600" : "bg-gray-600"
            }`}>
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  darkMode ? "translate-x-6" : ""
                }`}
              />
            </div>
          </label>
        </div>
      </div>
    </section>
  );
}

export default Settings;
