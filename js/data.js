const videos = JSON.parse(localStorage.getItem("videos")) || [
  {
    id: "lion",
    title: "Lions in the Wild",
    description: "Raw safari footage of lions roaming freely.",
    videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
    thumbnailUrl: "https://res.cloudinary.com/demo/image/upload/sample.jpg"
  }
];
