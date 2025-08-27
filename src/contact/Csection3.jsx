import React from "react";

const Csection3 = () => {
  return (
   <div className="w-[95%] mx-auto flex lg:flex-row flex-col">
    <div className="leftpart lg:w-1/2 w-full bg-[#f2f2f2] px-6 py-7 text-black">
      <h1 className="font-play py-2 font-bold text-3xl flex flex-col">
       <span className="font-roboto font-extrabold text-4xl"> Have A Question?</span>
       <span className="font-extralight">Send Us A Message</span>
      </h1>

      <form className="grid md:grid-cols-2 grid-cols-1 gap-3">
        <input
          type="text"
          placeholder="FIRST NAME"
          className="w-full bg-white p-2 rounded-xl"
        />
        <input
          type="text"
          placeholder="LAST NAME"
          className="w-full bg-white p-2 rounded-xl"
        />
        <input
          type="email"
          placeholder="ENTER YOUR EMAIL"
          className="w-full bg-white p-2 rounded-xl"
        />
        <input
          type="tel"
          placeholder="PHONE NUMBER"
          className="w-full bg-white p-2 rounded-xl"
        />
      </form>

      <div className="my-3 w-full py-3 flex justify-center">
        <span className="uppercase bg-[#1a237e] w-full text-center p-1 rounded-2xl text-white transition-colors duration-1000 hover:text-white hover:bg-black/60">
          Submit
        </span>
      </div>
    </div>
  <div className="leftpart lg:w-1/2 w-full h-[400px]">
  <iframe
    title="Office Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.907304550926!2d90.4032342149827!3d23.81033198458837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c74f0c12345%3A0xabcdef1234567890!2sGulshan%2C+Dhaka%2C+Bangladesh!5e0!3m2!1sen!2sbd!4v1693095623456!5m2!1sen!2sbd"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
  ></iframe>
</div>

 </div> 
  );
};

export default Csection3;
