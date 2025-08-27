import React from 'react'
import Bsection1 from '../blogFolder/Bsection1'
import BlogCard from '../cardspart/BlogCard'
import Footer from '../components/Footer'

const Blog = () => {
  return (
   <div className='absolute top-0 h-auto'>
    <Bsection1/>
     <div className='h-4'></div>
     <BlogCard
     imgUrl="https://images.pexels.com/photos/221525/pexels-photo-221525.jpeg "
     title="How to Extend the Life of Your Commercial Roof "
     description="No one wants to pay to replace their roof. Roof replacements can be costly and can disrupt the flow of your business. … "
     /> 

      <BlogCard
     imgUrl="https://images.pexels.com/photos/1453799/pexels-photo-1453799.jpeg "
     title="7 Common Roof Problems Homeowners Face "
     description="The weather is finally cooling down in East Texas. While the recent cold front is a cause to celebrate for many, it "
     />


      <BlogCard
     imgUrl="https://images.pexels.com/photos/625764/pexels-photo-625764.jpeg "
     title="East Dhaka Roofing and Fall Decor "
     description="As September winds to a close, fall is right around the corner. It’s still blistering hot, but signs of autumn are all … "
     />



      <BlogCard
     imgUrl="https://images.pexels.com/photos/10049937/pexels-photo-10049937.jpeg "
     title="7 Steps to Choosing the Perfect Roof Color "
     description="Choosing the right roof color is much, much harder than deciding on paint. Your roof makes up a large percentage of your … "
     />


      <BlogCard
     imgUrl="https://images.pexels.com/photos/31771166/pexels-photo-31771166.jpeg "
     title="6 Things to Know Before Scheduling Your Roof Replacement "
     description="Homeownership is great, until something breaks. Being the king of the castle means you’re the person who pays when things go wrong. … "
     />


      <BlogCard
     imgUrl="https://images.pexels.com/photos/15949287/pexels-photo-15949287.jpeg "
     title="Gutter Repair vs. Gutter Replacement in East Dhaka "
     description="You face a decision every time something you own breaks. Should you try to fix it, or should you just buy a … "
     />



      <BlogCard
     imgUrl="https://images.pexels.com/photos/48784/roof-plate-tiles-brick-black-48784.jpeg "
     title="Choosing the Best East Dhaka Remodeling Contractor "
     description="Estes Roofing is known for being the best Tyler area roofing contractor, but did you know we have a reputation for being … "
     />



      <BlogCard
     imgUrl="https://images.pexels.com/photos/1453799/pexels-photo-1453799.jpeg "
     title="Your Roof Warranty – Understanding the Fine Print "
     description="When you had your roof installed, you probably filed your roof warranty away thinking you’d never need it. Most people never do. … "
     />


      <BlogCard
     imgUrl="https://images.pexels.com/photos/260286/pexels-photo-260286.jpeg "
     title="East Dhaka Roof Repairs – Everything You Need to Know "
     description="If you’re worried about your roof, you might be putting off calling an expert because you’re worried about the expense. Our guide … "
     />


      <BlogCard
     imgUrl="https://images.pexels.com/photos/11255233/pexels-photo-11255233.jpeg "
     title="15 Questions to Ask Your Residential Roofing Contractor "
     description="If you’re looking for a residential roofing contractor, most likely it’s because your roof has problems. You want someone who will put … "
     />
     <Footer/>
    </div>
    
  )
}

export default Blog