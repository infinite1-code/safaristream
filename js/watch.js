const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const video = videos.find(v => v.id === id);

document.getElementById("player").src = video.videoUrl;
document.getElementById("title").textContent = video.title;
document.getElementById("description").textContent = video.description;
