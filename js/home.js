const grid = document.getElementById("video-grid");

videos.forEach(video => {
  const card = document.createElement("div");
  card.className = "video-card";
  card.innerHTML = `
    <img src="${video.thumbnailUrl}">
    <h3>${video.title}</h3>
  `;
  card.onclick = () => {
    location.href = `watch.html?id=${video.id}`;
  };
  grid.appendChild(card);
});
