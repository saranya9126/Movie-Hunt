
import { useEffect, useState } from 'react';
import Moviecard from '../Component/Moviecard';

const Home = () => {
  const[movies,setMovies]=useState([])
  const[page,setPage]=useState(1)
  const[search,setSearch]=useState()
  useEffect(()=>{
    let url =`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=1938b48ddad3c570d735f44e7dc50854`;
    if(search){
      url= `https://api.themoviedb.org/3/search/movie?query=${search}&api_key=1938b48ddad3c570d735f44e7dc50854`;
    }
  
    fetch(url)
    .then((response)=>response.json())
    .then((data)=> setMovies(data.results));
  },[page,search]);
  return (
    <div className='p-4 pt-16'>
      <input className='p-2 w-3/4 md-1/2 rounded border-2
       border-blue-800 bg-gray-900 opacity-60
       text-white font-bold backdrop-blur-md fixed top-20
       left-1/2 transform -translate-1/2 mt-2 z-10'
        type="text" placeholder='Search Movies....' 
        onClick={(e) => setSearch (e. target .value)}/>
  <div className='movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16'>
    {movies.map(movie =>{ 
      return( <Moviecard key={movie.id} movie={movie}/>

      );
      })}
  
  </div>
  <div className="pagination-container flex justify-between mt-5 ">
    <button
    disabled={page==1}
     className='p-2 bg-gray-700 text-white rounded cursor-pointer'
     onClick={() => {
      setPage((prev) => prev-1);
    }}>
      PREV</button>
    <button className='p-2 bg-gray-700 text-white rounded cursor-pointer'onClick={() => {
      setPage((prev) => prev+1);
    }}>NEXT</button>
  </div>
    </div>
  )
}

export default Home