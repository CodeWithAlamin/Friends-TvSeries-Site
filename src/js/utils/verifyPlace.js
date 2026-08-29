import checkEpisode from "./checkEpisode";
import checkSeason from "./checkSeason";
import renderVideoView from "./renderVideoView";
import aboutView from "../views/aboutView";
import episodeView from "../views/episodeView";
import homeView from "../views/homeView";
import jsonData from "../../data/allData.json";
import updateLayout from "./updateLayout";
import updateMeta, { SITE_URL } from "./updateMeta";

export default function (place) {
  if (place === "home") {
    const data = homeView(jsonData);
    updateMeta({
      title: "Friends TV series - Alamin",
      description:
        "Explore and watch episodes of the iconic 'Friends' TV series on this ad-free, user-friendly website.",
      image:
        SITE_URL + "/screenshots/friends-tv-series-preview-CodeWithAlamin.jpg",
      url: SITE_URL + "/#home",
    });

    updateLayout(data);
    return;
  }

  if (place === "about") {
    const data = aboutView();
    updateMeta({
      title: "About - Alamin",
      description:
        "About this project and the creator, Alamin (CodeWithAlamin). Connect on GitHub, LinkedIn, and Twitter.",
      url: SITE_URL + "/#about",
    });

    updateLayout(data);
    return;
  }

  const isEpisode = checkEpisode(place);

  if (isEpisode.status) {
    // temporary code
    const { data } = isEpisode;
    // set SEO for episode
    try {
      const ep = data.episode;
      const seasonNum = data.season.season;
      const epUrl = `${SITE_URL}/#season${seasonNum}-episode${ep.episode}`;
      const epImage = `${SITE_URL}/thumbnails/S${seasonNum}/S${seasonNum}E${ep.episode}.jpg`;

      updateMeta({
        title: `${ep.title} — Season ${seasonNum} Episode ${ep.episode} | Friends - Alamin`,
        description:
          ep.description ||
          `Watch ${ep.title} (Season ${seasonNum} Episode ${ep.episode}) of Friends.`,
        image: epImage,
        url: epUrl,
      });
    } catch (err) {
      // ignore meta errors
    }

    renderVideoView(data);
    // eslint-disable-next-line consistent-return
    return;
  }

  const isSeason = checkSeason(place);

  if (isSeason.status) {
    const { data } = isSeason;

    // set SEO for season
    try {
      const seasonNum = data.season.season;
      updateMeta({
        title: `Friends: Season ${seasonNum} — Episodes | Alamin`,
        description: `Browse episodes for Friends Season ${seasonNum}.`,
        image: SITE_URL + `/thumbnails/Seasons/Season-${seasonNum}.jpg`,
        url: SITE_URL + `/#season${seasonNum}`,
      });
    } catch (err) {
      // ignore
    }

    const layoutdata = episodeView(data);
    updateLayout(layoutdata);
  }
}

