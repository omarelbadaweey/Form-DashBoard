import React, { useState , useEffect } from 'react';

const Home = () => {

  const [user , setUsers] = useState([])
  const [time, setTime] = useState(0);
  useEffect(() =>{
    setUsers(JSON.parse(localStorage.getItem("user")))
  }  ,[])


  useEffect(() => {
    const timeon = setInterval(() => {
      setTime(prevTime => prevTime + 1);
    }, 1000);

    return () => {
      clearInterval(timeon);
    };
  }, []);
  const s = time % 60;
  const m = Math.floor(time / 60) % 60;
  const h = Math.floor(time / 3600) % 60;

    return (
      <section className=" antialiased ">
        <main className="max-w-7xl mx-auto p-4 sm:p-6">
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl border hover:scale-[1.03] transition border-gray-100 shadow-sm p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-violet-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-violet-600" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10a4 4 0 118 0 4 4 0 01-8 0Z"/><path fill-rule="evenodd" d="M4 20a8 8 0 1116 0H4Z" clip-rule="evenodd"/></svg>
                  </span>
                  <div>
                    <div className="text-2xl font-bold tracking-tight">3,256</div>
                    <div className="text-sm text-gray-500">Total Patients {user.name}</div>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-white hover:scale-[1.03] transition rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-sky-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-sky-600" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11V7a4 4 0 10-8 0v4H5a1 1 0 00-1 1v7h16v-7a1 1 0 00-1-1h-3Zm-6-4a2 2 0 114 0v4h-4V7Z"/></svg>
                  </span>
                  <div>
                    <div className="text-2xl font-bold tracking-tight">394</div>
                    <div className="text-sm text-gray-500">Available Staff</div>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-white hover:scale-[1.03] transition rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-orange-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12 6a6 6 0 100 12 6 6 0 000-12Zm1 2v4h3l-4 5-4-5h3V8h2z"/></svg>
                  </span>
                  <div>
                    <div className="text-2xl font-bold tracking-tight">$2,536</div>
                    <div className="text-sm text-gray-500">Avg Treat. Costs</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white hover:scale-[1.03] transition rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-pink-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-pink-600" viewBox="0 0 24 24" fill="currentColor"><path d="M5 11h14v2H5v-2Zm2-7h10v2H7V4Zm0 14h10v2H7v-2Z"/></svg>
                  </span>
                  <div>
                    <div className="text-2xl font-bold tracking-tight">38</div>
                    <div className="text-sm text-gray-500">Available Cars</div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          <section className="mt-4 sm:mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="hover:scale-[1.03] transition bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 lg:col-span-2">
              <h3 className="font-bold text-violet-700 capitalize  underline text-xl">Your Data</h3>

              <div className="flex items-center gap-2 my-2">
                <span className="h-2 w-2 rounded-full bg-teal-700 "></span>
                <span className="text-[#065C5C] font-bold capitalize">name : {user.name}</span>
              </div>
              <div className="flex items-center gap-2 my-2">
                <span className="h-2 w-2 rounded-full bg-green-300 "></span>
                <span className="text-[#065C5C] font-bold capitalize">age : {user.age} years </span>
              </div>
              <div className="flex items-center gap-2 my-2">
                <span className="h-2 w-2 rounded-full bg-red-400 "></span>
                <span className="text-[#065C5C] font-bold capitalize">email : {user.email}</span>
              </div>
              <div className="flex items-center gap-2 my-2">
                <span className="h-2 w-2 rounded-full bg-red-400 "></span>
                <span className="text-[#065C5C] font-bold capitalize">password : {user.password} </span>
              </div>
              <div className="flex items-center gap-2 my-2">
                <span className="h-2 w-2 rounded-full bg-blue-400 "></span>
                <span className="text-[#065C5C] font-bold capitalize">track : {user.track}</span>
              </div>
              <div className="flex items-center gap-2 my-2">
                <span className="h-2 w-2 rounded-full bg-violet-600 "></span>
                <span className="text-[#065C5C] font-bold capitalize">gender : {user.gender}</span>
              </div>
            </div>

            <div className="hover:scale-[1.03] transition p-4 bg-gradient-to-b from-sky-100 to-white flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-60 animate-float"></div>
              <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-60 animate-float"></div>
              
              <div className="relative z-10 bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl border border-sky-100 p-8 w-[300px] text-center">
                <h2 className="text-4xl font-extrabold text-sky-900 drop-shadow-sm" >{h}:{m}:{s}</h2>

                <div className="relative mt-6">
                  <svg className="mx-auto" width="200" height="200">
                    <circle
                      cx="100" cy="100" r="90"
                      stroke="rgba(186,230,253,0.6)"
                      stroke-width="12"
                      fill="none"
                    />
                    <circle
                      id="progress"
                      cx="100" cy="100" r="90"
                      stroke="url(#gradient)"
                      stroke-width="12"
                      fill="none"
                      stroke-linecap="round"
                      stroke-dasharray="565"
                      stroke-dashoffset="565"
                      transform="rotate(-90 100 100)"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#38bdf8"/>
                        <stop offset="100%" stop-color="#0ea5e9"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                    <i className="fas fa-clock text-sky-600 text-4xl"></i>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-4 sm:mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="hover:scale-[1.03] transition bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 border border-sky-100 hover:shadow-2xl transition duration-300 ease-in-out">
              <div className="hover:scale-[1.03] transition flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-sky-900">Total Users</h2>
                  <p className="text-sm text-gray-500">Last 7 days</p>
                </div>
                <div className="bg-sky-100 text-sky-600 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2h5m4-16v4m0 0v4m0-4h4m-4 0H7"/>
                  </svg>
                </div>
              </div>
              
              <div className="hover:scale-[1.03] transition mt-6 flex items-end justify-between">
                <h3 className="text-3xl font-bold text-sky-900">1,254</h3>
                <span className="text-green-600 font-medium flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
                  </svg>
                  +12%
                </span>
              </div>


            </div>


            <div className="hover:scale-[1.03] transition bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-800">Patients By Division</h3>
                <svg className="w-4 h-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08Z"/></svg>
              </div>
              <ul className="mt-4 divide-y divide-gray-100">
                <li className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-violet-50 flex items-center justify-center">
                      <svg className="w-5 h-5 text-violet-600" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-7.07 17.07l1.41-1.41A8 8 0 1120 12h2A10 10 0 0012 2z"/><path d="M12 6v6l4 2"/></svg>
                    </span>
                    <span className="text-gray-700">Cardiology</span>
                  </div>
                  <span className="font-semibold text-gray-900">247</span>
                </li>
                <li className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-sky-50 flex items-center justify-center">
                      <svg className="w-5 h-5 text-sky-600" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C7 3 3 7 3 12s4 9 9 9 9-4 9-9-4-9-9-9Zm1 4v6h4"/></svg>
                    </span>
                    <span className="text-gray-700">Neurology</span>
                  </div>
                  <span className="font-semibold text-gray-900">164</span>
                </li>
                <li className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-rose-50 flex items-center justify-center">
                      <svg className="w-5 h-5 text-rose-600" viewBox="0 0 24 24" fill="currentColor"><path d="M20 7H4l2-3h12l2 3ZM4 9h16l-1 11H5L4 9Z"/></svg>
                    </span>
                    <span className="text-gray-700">Surgery</span>
                  </div>
                  <span className="font-semibold text-gray-900">86</span>
                </li>
              </ul>
            </div>

            <div className="hover:scale-[1.03] transition rounded-2xl shadow-sm p-0 overflow-hidden bg-gradient-to-r from-violet-600 to-violet-700 text-white">
              <div className="p-6">
                <div className="text-3xl font-extrabold">3,240</div>
                <div className="text-sm/6 text-violet-100">Patients this month</div>
              </div>
              <div className="px-4 pb-4">
                <canvas id="miniSpark" className="w-full h-28"></canvas>
                <div className="flex items-center justify-between text-xs text-violet-200 px-2 pb-3">
                  <span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span>
                </div>
              </div>
            </div>
          </section>
        </main>


      </section>
    );
}

export default Home;



