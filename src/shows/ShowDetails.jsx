import { useEffect, useState } from "react";
import "./shows.css";
import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ show }) {
  // keep the selected episode in local state
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  // clear selected episode whenever the show changes
  useEffect(() => {
    setSelectedEpisode(null);
  }, [show]);

  // no show selected yet
  if (!show) {
    return <p>Please select a show to begin.</p>;
  }

  // show selected -> render list + details
  return (
    <section className="show-details">
      <EpisodeList
        episodes={show.episodes}
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
      />
      <EpisodeDetails episode={selectedEpisode} />
    </section>
  );
}
