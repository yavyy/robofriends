import SearchBox from './components/SearchBox'
import CardList from './components/CardList'
import { useEffect, useState } from 'react'

function App() {

  const [searchField, setSearchField] = useState('');
  const [robots, setRobots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    ; (
      async () => {
        try {
          setLoading(true);
          setError(false);
          const response = await fetch('https://jsonplaceholder.typicode.com/users');
          if(!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
          const data = await response.json();
          setRobots(data);
          setLoading(false);
        } catch (error) {
          console.error(error)
          setError(true);
          setLoading(false);
        }
      }
    )()
  }, [])

  const filteredRobots = robots.filter((robot) => {
    return robot.name.toLowerCase().includes(searchField.toLowerCase());
  })

  if (loading) {
    return (
      <div className='w-full min-h-screen flex flex-col items-center justify-center'>
        <h1 className='font-extralight text-4xl my-5 text-[#0ccac4]'>Loading...</h1>
      </div>
    )
  }

  if (error) {
    return (
      <div className='w-full min-h-screen flex flex-col items-center justify-center'>
        <h1 className='font-extralight text-4xl my-5 text-[#0ccac4] tracking-tighter'>Something went wrong</h1>
      </div>
    )
  }

  return (
    <div className='w-full min-h-screen flex flex-col justify-center'>
      <h1 className='font-extralight text-center text-4xl my-5 text-[#0ccac4]'>ROBOFRIENDS</h1>
      <SearchBox serachField={searchField} setSearchField={setSearchField} />
      {
        filteredRobots.length > 0 ?
          (
            <CardList filteredRobots={filteredRobots} />
          ) : <h1 className='font-extralight text-center text-3xl mt-10 text-[#0ccac4]'>No results found</h1>
      }
    </div>
  )
}

export default App
