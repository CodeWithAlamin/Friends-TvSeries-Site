export default function (data) {
  const epNum = data.episode.episode;
  const seasonNum = data.season.season;
  const sourceStorageKey = "friends-tv-selected-source";

  const sources = [
    {
      name: "VidLove",
      url: `https://player.vidlove.cc/embed/tv/1668/${seasonNum}/${epNum}`,
    },
    {
      name: "Cinezo",
      url: `https://player.cinezo.live/embed/tv/1668/${seasonNum}/${epNum}`,
    },
    {
      name: "Vidup",
      url: `https://vidup.to/tv/1668/${seasonNum}/${epNum}`,
    },
    {
      name: "111Movies",
      url: `https://111movies.net/tv/1668/${seasonNum}/${epNum}?autoplay=1&theme=23ddc36c`,
    },
  ];

  const getActiveSource = () => {
    const defaultSource = sources[0];

    try {
      const savedSourceName = localStorage.getItem(sourceStorageKey);

      if (!savedSourceName) {
        return defaultSource;
      }

      return (
        sources.find((source) => source.name === savedSourceName) ?? defaultSource
      );
    } catch (error) {
      return defaultSource;
    }
  };

  const activeSource = getActiveSource();

  const sourceButtons = sources
    .map(
      (source) => `
        <button
          type="button"
          class="video-source-switcher__button ${
            source.name === activeSource.name ? "is-active" : ""
          }"
          data-video-source
          data-video-source-name="${source.name}"
          data-video-source-url="${source.url}"
        >
          ${source.name}
        </button>
      `,
    )
    .join("");

  const iframeMarkup = `
    <iframe
      id="my-player"
      class="responsive-embed-item"
      data-video-frame
      src="${activeSource.url}"
      frameborder="0"
      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
      allowfullscreen="true"
      webkitallowfullscreen="true"
      mozallowfullscreen="true"
    ></iframe>
  `;


  const innerMarkup = data.season.episodes
    .map(
      (curE) => `
  <a href="#episode${curE.episode}" 
  data-name="Episode ${curE.episode}" 
  data-dest="season${data.season.season}-episode${curE.episode}" 
  class="episode-cards__card  ${
    data.episode.episode === curE.episode ? "playing" : ""
  }">
    
      <div class="thumbnail">
        <img src="/thumbnails/S${data.season.season}/S${data.season.season}E${
          curE.episode
        }.jpg" alt="Episode ${curE.episode}" />
      </div>
      
      <h2 class="title">${curE.title}</h2>
      <h3 class="title-secondary">Episode: ${curE.episode}</h3>
      <span class="release-date">${curE.date}</span>
  </a>
  `,
    )
    .join("");

  return `
<div class="container">
<section class="video-section">

  <div class="video-container">
    <div class="video-source-switcher" aria-label="Video sources">
      ${sourceButtons}
    </div>

    ${iframeMarkup}
  </div>

  <div class="video-info">
    <h1 class="video-title">${data.episode.title}</h1>
    <hr>
    <h2 class="video-secondary-title">Season: ${data.season.season} Episode: ${data.episode.episode}</h2>
    <span class="release-date">${data.episode.date}</span>
    <hr>
    <p class="video-description">${data.episode.description}</p>
  </div>
</section>

<section class="other-episode-section">
  <h2 class="primary-heading-episodde">Other Episodes</h2>

  <section class="episode-cards">
    ${innerMarkup}
  </section>
</section>
</div>
  `;
}

