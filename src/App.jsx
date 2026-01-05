import { useEffect, useState } from 'react';

function App() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);

  async function getPeople(url) {
    try {
      setLoading(true);
      const res = await fetch(url);
      if (!res.ok) throw new Error('Something went wrong');
      const data = await res.json();
      console.log(data.results);
      setPeople(data.results);
      setNextUrl(data.next);
      setPrevUrl(data.previous);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => {
    getPeople('https://swapi.tech/api/people?page=10&limit=10');
  }, []);

  return (
    <div>
      <h1 className="text-center p-8 text-3xl">Star Wars Characters</h1>
      {loading ? (
        <>
          <div className="text-center p-8 text-xl">
            <p>Loading ...</p>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-around gap-8">
            <button
              disabled={prevUrl === null}
              className={`${
                prevUrl === null
                  ? 'bg-gray-400 p-4 disabled:text-white'
                  : 'bg-green-400 p-4 hover:bg-green-600'
              }`}
              onClick={() => getPeople(prevUrl)}
              type="button"
            >
              Previous
            </button>
            <button
              disabled={nextUrl === null}
              className={`${
                nextUrl === null
                  ? 'bg-gray-400 p-4 disabled:text-white'
                  : 'bg-green-400 p-4 hover:bg-green-600'
              }`}
              onClick={() => getPeople(nextUrl)}
              type="button"
            >
              Next
            </button>
          </div>
          <ul className="grid grid-cols-4 gap-10 ml-20 mr-20 m-10 bg-green-100 p-8 rounded-lg capitalize">
            {people.map((item) => (
              <li key={item.uid} className="bg-green-300 p-8">
                {item.name}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
