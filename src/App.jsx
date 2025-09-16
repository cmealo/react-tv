/**
 * React TV is a web streaming platform that allows users to browse
 * through the episodes of a variety of different shows.
 */
import { useState } from "react";
import { tvShows as showsData } from "./shows/data"; // <-- match named export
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
        <ShowSelection shows={shows} setSelectedShow={setSelectedShow} />
      </header>

      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
