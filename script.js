// ===== Navbar =====
function renderNavbar(targetId = "navbar") {
  const navbar = document.getElementById(targetId);
  if (!navbar) return;
  navbar.innerHTML = `
    <div class="navbar">
      <a href="index.html">KenyaTube</a>
      <div>
        <a href="upload.html">Upload</a>
        <a href="#">About</a>
      </div>
    </div>
  `;
}

// Render navbar
renderNavbar();

// ===== Video Gallery =====
const container = document.getElementById('videoContainer');
const videos = JSON.parse(localStorage.getItem('videos') || '[]');

if (videos.length === 0) {
  container.innerHTML = `
    <p class="no-videos">
      No videos yet. Go to <a href="upload.html">Upload Page</a>
    </p>
  `;
} else {
  videos.forEach((video) => {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.innerHTML = `
      <video src="${video.src}" muted></video>
      <div class="video-info">
        <h3>${video.title}</h3>
        <p>${video.description}</p>
      </div>
    `;
    container.appendChild(card);

    // Open modal when card clicked
    card.addEventListener('click', () => openModal(video));
  });
}

// ===== Modal =====
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const closeBtn = document.querySelector('.modal .close');

function openModal(video) {
  modal.style.display = 'block';
  modalVideo.src = video.src;
  modalTitle.textContent = video.title;
  modalDescription.textContent = video.description;
}

closeBtn.onclick = () => {
  modal.style.display = 'none';
  modalVideo.pause();
  modalVideo.src = '';
};

window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
  }
};
