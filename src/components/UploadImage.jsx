import React, { useEffect, useState } from 'react';

const UploadImage = () => {
   
   const [image, setImage] = useState(null)

   useEffect(() =>{
    const saveImage = localStorage.getItem("myImage")
    if(saveImage) return setImage(saveImage)
   },[]) 
   
   const handelImage = (e) =>{
    const file = e.target.files[0]
    if (!file) return;

    const reader = new FileReader(file)
    reader.onloadend = () => {
        localStorage.setItem("myImage" , reader.result)
        setImage(reader.result)

    }
    reader.readAsDataURL(file)

   }
   return (
        <>
        
            <div class="flex flex-col items-center gap-3">
                <input type="file" id="file" class="hidden" onChange={handelImage}/>

                {!image && (
                    <label for="file" 
                    class="cursor-pointer bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold transition hover:bg-indigo-700">
                    اختر صوره
                </label>
                )

                }
            </div>
            {image && (

                <div>
                    <img src={image}  className='w-15 h-15 rounded-full object-cover'/>
                </div>
            )


            }
        </>
    );
}

export default UploadImage;
