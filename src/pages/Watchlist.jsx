
import { useContext, useState } from 'react';
import GenreFilter from '../Component/GenreFilter'
import { WatchListContext } from '../context/WatchListContext';
import Moviecard from '../Component/Moviecard';


const Watchlist = () => {
  const {watchlist}=useContext(WatchListContext)
  const [search,setSearch]=useState("")
  const filterdMovies = watchlist.filter((movie) =>
  movie.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className='p-4 pt-16'>
       <input className='p-2 w-3/4 md-1/2 border-2 rounded
       border-blue-700 bg-gray-900 opacity-80
       text-white font-bold backdrop-blur-md fixed top-20
       left-1/2 transform -translate-1/2 mt-2 z-10'
       onChange={(e) => setSearch(e.target.value)}
        type="text" placeholder='Search Movies....'/> 
      
        <div className=' mt-16 flex justify-center'>
          <GenreFilter/>
        </div>
        <div className='movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16'>
    {filterdMovies.map(movie =>{ 
      return( <Moviecard key={movie.id} movie={movie}/>

      );
      })}
  
  </div>
     </div>  
  );
};

export default Watchlist