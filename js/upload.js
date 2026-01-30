function uploadVideo() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const videoUrl = document.getElementById("videoUrl").value;
  const thumbnailUrl = document.getElementById("thumbnailUrl").value;

  const videos = JSON.parse(localStorage.getItem("videos")) || [];

  videos.push({
    id: Date.now().toString(),
    title,
    description,
    videoUrl,
    thumbnailUrl
  });

  localStorage.setItem("videos", JSON.stringify(videos));
  alert("Video saved locally!");
  location.href = "index.html";
}
