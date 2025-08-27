// Tracks.js
function Tracks() {
  return (
    // <div className="p-8 bg-gray-100 min-h-screen">
    //   <h1 className="text-3xl font-bold mb-6 text-gray-800">Learning Tracks</h1>

    //   {/* Frontend Track */}
    //   <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
    //     <h2 className="text-2xl font-semibold text-blue-600 mb-4">Frontend Track</h2>
    //     <ul className="list-disc pl-6 space-y-2 text-gray-700">
    //       <li>HTML & CSS → أساسيات بناء الصفحات</li>
    //       <li>JavaScript → التعامل مع التفاعلات والديناميكية</li>
    //       <li>React.js → بناء تطبيقات حديثة وسريعة</li>
    //       <li>Tailwind CSS → تصميم واجهات أنيقة بسرعة</li>
    //       <li>Version Control (Git & GitHub)</li>
    //     </ul>
    //   </div>

    //   {/* Backend Track */}
    //   <div className="bg-white p-6 rounded-2xl shadow-md">
    //     <h2 className="text-2xl font-semibold text-green-600 mb-4">Backend Track</h2>
    //     <ul className="list-disc pl-6 space-y-2 text-gray-700">
    //       <li>Node.js & Express → إنشاء الخوادم والـ APIs</li>
    //       <li>Databases (MongoDB / MySQL) → تخزين البيانات</li>
    //       <li>Authentication & Authorization → تسجيل الدخول والصلاحيات</li>
    //       <li>RESTful APIs & GraphQL → طرق التواصل مع الواجهات</li>
    //       <li>Deployment (Heroku, Vercel, Docker) → نشر المشروع</li>
    //     </ul>
    //   </div>
    // </div>
    <section className="  flex items-center justify-center  mt-5 p-3 w-[100%]">

  <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-3xl border border-gray-200">
    <div className="text-center mb-8">
      <p className="text-sm text-gray-500 font-medium">UI Design Tips</p>
      <h1 className="text-2xl md:text-3xl font-bold text-[#065C5C]">Web Development</h1>
      <p className="text-gray-500 text-lg">Full Stack Developer</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <div className="border border-gray-300 rounded-lg p-3 md:p-5 hover:scale-[1.03] transition">
        <h2 className="text-center text-orange-500 font-semibold mb-4">Frontend Developer</h2>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">1</div>
            <span className="font-medium text-gray-700">HTML & CSS</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">2</div>
            <span className="font-medium text-gray-700">Tailwind</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">3</div>
            <span className="font-medium text-gray-700">JavaScript</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">4</div>
            <span className="font-medium text-gray-700">React.js</span>
          </div>
        </div>
      </div>

      <div className="border border-gray-300 rounded-lg p-3 md:p-5 hover:scale-[1.03] transition">
        <h2 className="text-center text-blue-500 font-semibold mb-4">Backend Developer</h2>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">1</div>
            <span className="font-medium text-gray-700">Python & Django</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">2</div>
            <span className="font-medium text-gray-700">Node.js</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">3</div>
            <span className="font-medium text-gray-700">MySQL</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">4</div>
            <span className="font-medium text-gray-700">MongoDB</span>
          </div>
        </div>
      </div>

    </div>

    <p className="text-center text-gray-400 text-sm mt-6">Save it for later</p>
  </div>

</section>
  );
}

export default Tracks;
