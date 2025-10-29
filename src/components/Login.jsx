import { useNavigate } from 'react-router-dom';
import { useState } from "react";
import Swal from 'sweetalert2';
Swal
const Login = () => {
    const showAlert = () => {
    Swal.fire({
      // title: "تم بنجاح!",
      text: "املئ جميع الحقول ",
      icon: "error",
      confirmButtonText: "حسنا"
    });
  };
    const navigate = useNavigate()
    const handelDash = () =>{
        // navigate("/dashboard")
        if (users.name === "" || users.age ===""
          ||users.email === "" || users.password ===""
          ||!users.track || !users.gender
        ) {
          navigate("/")
          showAlert()
        }else{
          navigate("/dashboard")
        }
    }
    const [users , setUsers] = useState({
      name :'',
      age :'',
      email :'',
      password :'',
      track :'',
      gender :null,
      message :'',
      accepted :null
    })

    const handelForms = (e) =>{
      e.preventDefault()
      localStorage.setItem( "user" , JSON.stringify(users));
    }
    return (
      <>
      <section className="bg-[#00313193] flex items-center justify-center flex-col min-h-screen p-4">

        <div className="bg-white rounded-2xl shadow-md w-full max-w-3xl px-8 py-6">
          <h2 className='text-center text-[#065C5C] capitalize font-bold border-b-2 pb-2 text-xl mb-2'>type your data </h2>
          <form className="space-y-3 "  onSubmit={handelForms}>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1"> Name <span className="text-[#065C5C]">*</span></label>
                <input type="text" className="w-full rounded-lg px-3 py-1.5 outline-2 outline-[#065C5C] focus:shadow-xl focus:scale-[1.02] transition-all duration-[.3s]" onInput={(e) => setUsers({...users ,name : e.target.value})}/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age <span className="text-[#065C5C]">*</span></label>
                <input type="number" className="w-full rounded-lg px-3 py-1.5 outline-2 outline-[#065C5C] focus:shadow-xl focus:scale-[1.02] transition-all duration-[.3s]" onInput={(e) => setUsers({...users ,age : e.target.value})}/>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-[#065C5C]">*</span></label>
              <input type="email" className="w-full rounded-lg px-3 py-1.5 outline-2 outline-[#065C5C] focus:shadow-xl focus:scale-[1.02] transition-all duration-[.3s]" onInput={(e) => setUsers({...users ,email : e.target.value})}/>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password <span className="text-[#065C5C]">*</span></label>
                <input type="password" className="w-full rounded-lg px-3 py-1.5 outline-2 outline-[#065C5C] focus:shadow-xl focus:scale-[1.02] transition-all duration-[.3s]" onInput={(e) => setUsers({...users ,password : e.target.value})}/>
              </div>
              <div>        
                {/* <label className="block text-sm font-medium text-gray-700 mb-1">Track <span className="text-[#065C5C]">*</span></label> */}
                <select className="w-full mt-6 cursor-pointer rounded-lg px-3 py-1.5 outline-2 outline-[#065C5C] focus:shadow-xl focus:scale-[1.02] transition-all duration-[.3s]" onInput={(e) => setUsers({...users ,track:e.target.value})}>
                  <option   hidden className='cursor-pointer '>track</option>
                  <option value="front" className='cursor-pointer'>Front</option>
                  <option value="back" className='cursor-pointer'>Back</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type Gender <span className="text-[#065C5C]">*</span></label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center rounded-lg px-3 py-1.5 cursor-pointer outline-2 outline-[#065C5C] hover:shadow-xl active:scale-[1.02] transition-all duration-[.3s]">
                  <input type="radio"  value="male" name="Gender" onChange={(e) => setUsers({ ...users,gender:e.target.value})} className="mr-2"/>
                  Male 👨
                </label>
                <label className="flex items-center  rounded-lg px-3 py-1.5 cursor-pointer outline-2 outline-[#065C5C] hover:shadow-xl active:scale-[1.02] transition-all duration-[.3s]">
                  <input type="radio" value="female" name="Gender" onChange={(e) => setUsers({ ...users,gender:e.target.value})} className="mr-2"/>
                  Female 👩‍🦰
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message <span className="text-[#065C5C]">*</span></label>
              <textarea placeholder='kkkk' rows="3" className="w-full rounded-lg px-3 py-1.5 outline-2 outline-[#065C5C] focus:shadow-xl focus:scale-[1.02] transition-all duration-[.3s]" onChange={(e) => setUsers({...users ,message:e.target.value})}></textarea>
            </div>

            <div className="flex items-start">
              <input id="consent" type="checkbox" className="mt-1 mr-2 cursor-pointer" onChange={(e) => setUsers({...users ,accepted:e.target.checked})}/>
              <label htmlFor="consent" className="text-sm text-gray-600 cursor-pointer">Remembre Me. </label>
            </div>

            <div>
              <button type="submit" className="btn-anmi w-full border " onClick={handelDash}>
                Submit
              </button>
            </div>
          </form>

        </div>

      </section>
      </>
    );
}

export default Login;
