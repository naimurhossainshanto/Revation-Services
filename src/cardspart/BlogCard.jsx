import React from 'react'

const BlogCard = ({ imgUrl, title, description }) => {
  return (
    <div className="flex lg:flex-row flex-col group cursor-pointer my-4 items-center w-[90%] mx-auto">
      {/* Image Part */}
      <div className="lg:w-50 lg:h-40 h-60 w-full bg-amber-500 overflow-hidden">
        <img
          src={imgUrl}
          alt="Not found"
          className="w-full h-full object-center object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content Part */}
      <div className="w-full flex flex-col p-2 gap-y-4">
        <h1 className="font-roboto font-extrabold text-2xl">{title}</h1>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  )
}

export default BlogCard
