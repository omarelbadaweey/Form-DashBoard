function Reports() {
  return (
<div className="p-6 space-y-6">
  <h1 className="text-3xl font-bold mb-6 text-[#065C5C]">Reports</h1>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <i className="fa-solid fa-users text-blue-600 text-3xl mb-3"></i>
      <h2 className="text-xl font-semibold">Users</h2>
      <p className="text-gray-600">1,245 Active Users</p>
    </div>

    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <i className="fa-solid fa-chart-line text-green-600 text-3xl mb-3"></i>
      <h2 className="text-xl font-semibold">Sales</h2>
      <p className="text-gray-600">$12,450 this month</p>
    </div>

    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <i className="fa-solid fa-dollar-sign text-yellow-500 text-3xl mb-3"></i>
      <h2 className="text-xl font-semibold">Revenue</h2>
      <p className="text-gray-600">$48,900 total</p>
    </div>
  </div>

  <div className="bg-white p-5 rounded-xl shadow">
    <h2 className="text-xl sm:text-2xl font-bold mb-4 text-[#065C5C]">Detailed Reports</h2>

    <div className="overflow-x-auto">
      <table className="w-full border-collapse min-w-[400px]">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3 border-b">ID</th>
            <th className="p-3 border-b">Title</th>
            <th className="p-3 border-b">Status</th>
            <th className="p-3 border-b">Date</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-gray-50">
            <td className="p-3 border-b">1</td>
            <td className="p-3 border-b">Monthly Sales</td>
            <td className="p-3 border-b text-green-600 font-semibold">Completed</td>
            <td className="p-3 border-b">Aug 15, 2025</td>
          </tr>
          <tr className="hover:bg-gray-50">
            <td className="p-3 border-b">2</td>
            <td className="p-3 border-b">User Activity</td>
            <td className="p-3 border-b text-yellow-500 font-semibold">Pending</td>
            <td className="p-3 border-b">Aug 18, 2025</td>
          </tr>
          <tr className="hover:bg-gray-50">
            <td className="p-3 border-b">3</td>
            <td className="p-3 border-b">System Errors</td>
            <td className="p-3 border-b text-red-500 font-semibold">Failed</td>
            <td className="p-3 border-b">Aug 20, 2025</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

  );
}

export default Reports;
