import { useCallback, useEffect } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addData,
  setError,
  setLoading,
  setPagination,
} from "./features/DataSlice";
import Dashboard from "./component/Dashboard.component";

function App() {
  const dispatched = useDispatch();
  const selectedData = (state) => state.data.data;
  const pokemonData = useSelector(selectedData);
  const selectedLoading = (state) => state.data.loading;

  const isDataLoading = useSelector(selectedLoading);

  // Need to have
  // 1. Fetch and List Pagination data with Redux
  // 2. Implement Search Bar that takes the name of pokemon
  // 3. Type Filter based on Pokemon
  // 4. Redux State management store for data and filters
  // 5. Loading and error management with redux
  // 6. UI Layout :  Grid Layout, Proper Loading and error display, Paginated controls

  const fetchPokemonData = async (url) => {
    dispatched(setLoading(true));
    try {
      const res = await fetch(url ?? `https://pokeapi.co/api/v2/pokemon`);
      const data = await res.json();
      dispatched(addData(data.results));
      dispatched(
        setPagination({
          next: data.next,
          previous: data.previous,
        })
      );
    } catch (error) {
      console.log(error);
      dispatched(setError(true));
    } finally {
      dispatched(setLoading(false));
    }
  };

  const onPaginationClick = useCallback((url) => {
    fetchPokemonData(url);
  }, []);

  useEffect(() => {
    fetchPokemonData();
  }, []);

  if (isDataLoading) {
    return <h1>Loader.....</h1>;
  }

  return <Dashboard data={pokemonData} onPaginationClick={onPaginationClick} />;
}

export default App;
