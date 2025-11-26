import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Contact() {
  const navigate = useNavigate()
   const [result, setResult] = useState("");
   const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "5ddfcbcd-4c6d-4224-bac6-bdfa579c5659");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");

    location.reload()
  };

  
  return (
    <div id='Contact' className='hero h-auto w-full py-6 flex flex-col justify-center border-b border-zinc-600'>
      <div className='flex justify-center'>
              <h1 className='w-fit text-3xl text-center my-2 font-semibold border-b pb-2 border-zinc-500'>Contact Us</h1>

      </div>
      <div className='w-[80%] md:w-[500px] flex flex-col items-center mx-auto border rounded-lg p-6 mt-10'>
        <form onSubmit={onSubmit}>
            <label>Name :</label>
            <input name='name' required className='w-full h-11 border px-2 border-white rounded my-2 text-white' type="text" placeholder='Enter Your Name' />
            <label>E-Mail :</label>
            <input name='E-Mail' required className='w-full h-11 border px-2 border-white rounded my-2 text-white' type="text" placeholder='Enter Your E-Mail' />
            <label>Massage :</label>
            <textarea name='massages' required className='w-full h-20 border px-2 border-white rounded my-2 text-white' placeholder='Enter Your Massages...'></textarea>
            <button onSubmit={onSubmit} onClick={()=>navigate("/")}  className='w-full mt-4 px-6 py-2 text-lg font-semibold rounded bg-blue-500'>Sumbit</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
