const MainCard = ({ imgUrl, title }) => {
  return (
    <div className="h-full lg:w-72 w-full bg-black shadow-xl rounded-lg overflow-hidden">
      <div className="h-full lg:w-72 w-full bg-white group">
        {/* Image part */}
        <div className="img h-64 lg:w-72 w-full overflow-hidden">
          <img
            src={imgUrl}
            alt="Not found"
            className="w-full h-full object-cover object-center 
                       transform transition-transform duration-500 ease-in-out 
                       group-hover:scale-110"
          />
        </div>

        {/* Title */}
        <h1
          className="mx-4 my-2 font-semibold font-play 
                     transition-colors duration-300 
                     group-hover:text-yellow-400"
        >
          {title}
        </h1>

        {/* Description */}
        <p className="mx-4 text-sm text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus velit magni alias animi ducimus aspernatur ipsam omnis placeat labore cupiditate.
        </p>

        {/* Button */}
        <span
          className="inline-block mx-4 my-2 px-3 py-1 bg-yellow-500 cursor-pointer font-semibold rounded-sm
                     transition-transform duration-300 transform hover:scale-105 active:scale-95"
        >
          Learn more
        </span>
      </div>
    </div>
  )
}

export default MainCard


