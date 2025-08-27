import React from "react";
import Faqcard from "../cardspart/Faqcard";
import Claimecaed from "../cardspart/Claimecaed";

const ICsection3 = () => {
  return (
    <div className="h-auto w-screen">
      <div className="container mx-auto flex lg:flex-row flex-col items-center my-1">
        <div className="leftpart lg:w-1/2 w-full">
          <div className="flex gap-4 items-center font-montserrat font-semibold">
            <div className="h-1 w-8 bg-yellow-500"></div>
            <div>Roofing Insurance F.A.Q</div>
          </div>

          <h1 className="my-3 text-6xl font-play font-extrabold">
            Frequently <br /> Asked Questions
          </h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error,
            suscipit aliquid aspernatur cupiditate, beatae atque recusandae
            aperiam sit, reprehenderit est natus impedit iste rerum. Maxime.
          </p>
           <Faqcard/>
           <Faqcard/>
           <Faqcard/>
           <Faqcard/>
           <Faqcard/>
        </div>
        <div className="rightpart lg:w-1/2 w-full flex justify-end">
         <div className="w-96 bg-[#F5F5F5] h-full p-2">
              <div className="font-roboto text-3xl font-bold">Latest Articles</div>
           <div className="w-12 h-1 my-1 bg-amber-500"></div>
           <div className="my-2">
            <Claimecaed/>
             <Claimecaed/>
              <Claimecaed/>
               <Claimecaed/>
                <Claimecaed/>
           </div>
         </div>
        </div>
      </div>
    </div>
  );
};

export default ICsection3;
