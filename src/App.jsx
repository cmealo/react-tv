/**
 * React TV is an web streaming platform that allows users to browse
 * through the episodes of a variety of different shows.
 */
import { useState } from "react";
// TODO: import your shows data from src/shows/data.js
import showsData from "./shows/data";
// TODO: import ShowSelection and ShowDetails components
import ShowSelection from "./shows/ShowSelection";
import ShowDetails from "./shows/ShowDetails";

export default function App() {
  // put shows data into state
  const [shows] = useState(showsData);

  // keep track of which show is selected
  const [selectedShow, setSelectedShow] = useState(null);

  return (
    <>
      <header>
        {/* render ShowSelection and pass in shows + setSelectedShow */}
        <ShowSelection shows={shows} setSelectedShow={setSelectedShow} />
      </header>

      <main>
        {/* render ShowDetails and pass in selectedShow */}
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
