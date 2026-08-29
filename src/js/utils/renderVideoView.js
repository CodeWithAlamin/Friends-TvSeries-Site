import videoView from "../views/videoView";

export default function (data) {
  // const video = document.createElement("iframe");
  // video.src = data.vidUrl;
  // video.allowFullscreen = true;
  // video.id = "my-player";

  const layoutdata = videoView(data);
  const container = document.getElementById("App");

  if (!container) {
    return;
  }

  container.style.transform = "translateX(1rem)";
  container.style.opacity = "0";
  window.scrollTo(0, 0);
  setTimeout(() => {
    container.innerHTML = layoutdata;

    // const videoContainer = container.querySelector(".video-container");
    // videoContainer.appendChild(video);

    const videoFrame = container.querySelector("[data-video-frame]");
    const sourceButtons = container.querySelectorAll("[data-video-source]");

    const saveSelectedSource = (sourceName) => {
      try {
        localStorage.setItem("friends-tv-selected-source", sourceName);
      } catch (error) {
        // Ignore storage issues and keep the current source active.
      }
    };

    sourceButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const sourceUrl = button.getAttribute("data-video-source-url");
        const sourceName = button.getAttribute("data-video-source-name");

        if (!videoFrame || !sourceUrl) return;

        videoFrame.src = sourceUrl;
        saveSelectedSource(sourceName || sourceUrl);

        sourceButtons.forEach((sourceButton) => {
          sourceButton.classList.toggle(
            "is-active",
            sourceButton === button,
          );
        });
      });
    });

    container.style.transform = "translateX(0)";
    container.style.opacity = "1";
  }, 100);
}

