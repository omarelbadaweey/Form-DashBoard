import { useNavigate, Outlet } from "react-router-dom";
import Header from "./Header";
import Swal from "sweetalert2";

function Dashboard() {

  const navigate = useNavigate();

  const showAlert = () =>{
    Swal.fire({
      title: "Do you want to log out?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, log out!",
      }).then((result) => {
    if (result.isConfirmed) {
      let timerInterval;
      Swal.fire({
      title: "You will be logged out",
      html: "I will close in <b></b> milliseconds.",
      timer: 1500,
      timerProgressBar: true,
      didOpen: () => {
          Swal.showLoading();
          const timer = Swal.getPopup().querySelector("b");
          timerInterval = setInterval(() => {
          timer.textContent = `${Swal.getTimerLeft()}`;
          }, 100);
      },
      willClose: () => {
          clearInterval(timerInterval);
      }
      }).then((result) => {
      /* Read more about handling dismissals below */
      if (result.dismiss === Swal.DismissReason.timer) {
          console.log("I was closed by the timer");
      }
      });
      localStorage.clear()
      setTimeout(() => {
          navigate("/")
      }, 1500);
    }
    });
  }
  return (
    <>
    <Header/>
    <section className="bg-gray-150 text-[#065C5C] flex w-full h-[calc(100vh-75px)] fixed top-[75px]">
      {/* الـ Sidebar */}
      <div className="menu w-[95px] p-5  border-r-1 h-full border-gray-300 bg-white text-[#065C5C]">
        <ul className="space-y-5 flex flex-col h-[90%] ">
          <li>
            <button
              onClick={() => navigate("/dashboard/home")}
              className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-xl justify-center active:scale-[1.1] hover:bg-[#065C5C] hover:text-white w-full"
            >
              <i className="fas fa-home text-2xl"></i>
            </button>
          </li>
          <li>
            <button
              onClick={() => navigate("/dashboard/track")}
              className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-xl justify-center active:scale-[1.1] hover:bg-[#065C5C] hover:text-white w-full"
            >
              <i className="fa-solid fa-code text-2xl"></i>
            </button>
          </li>
          <li>
            <button
              onClick={() => navigate("/dashboard/reports")}
              className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-xl justify-center active:scale-[1.1] hover:bg-[#065C5C] hover:text-white w-full"
            >
              <i className="fa-solid fa-chart-line text-2xl"></i>
            </button>
          </li>
          <li>
            <button
              onClick={() => navigate("/dashboard/settings")}
              className="cursor-pointer flex justify-center  items-center  active:scale-[1.1] gap-2 px-3 py-2 rounded-xl hover:bg-[#065C5C] hover:text-white w-full"
            >
              <i className="fas fa-cog text-2xl"></i>
            </button>
          </li>
          <li className="mt-auto">
            <button
              onClick={showAlert}
              className="cursor-pointer flex justify-center  active:scale-[1.1] items-center gap-2 px-3 py-2 rounded-xl text text-red-700 hover:bg-red-700 hover:text-white w-full"
            >
              <i className="fas fa-sign-out-alt text-2xl"></i>
            </button>
          </li>
        </ul>
      </div>

      {/* هنا المحتوى اللي بيتغير حسب الـ Route */}
      <div className="flex-1 p-2 overflow-auto bg-gray-100">
        <Outlet />
      </div>
    </section>
    </>
  );
}

export default Dashboard;
