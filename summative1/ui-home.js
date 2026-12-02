/* =========================================================
   ALCHEConnect — Theme Switcher, Gallery & Featured Preview
   Author: Member 1 (UI, Layout & Accessibility Lead)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initCampusGallery();
  initHomeFeaturedPreview();
});

// 1. Accessible Dark / Light Theme Toggle (persists across pages)
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("alcheconnect_theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  if (!toggleBtn) return;

  const updateButtonLabel = () => {
    const isLight = document.body.classList.contains("light-theme");
    toggleBtn.textContent = isLight ? "🌙 Dark Mode" : "☀️ Light Mode";
    toggleBtn.setAttribute("aria-pressed", String(isLight));
  };

  updateButtonLabel();

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    localStorage.setItem("alcheconnect_theme", isLight ? "light" : "dark");
    updateButtonLabel();
  });
}

// 2. Interactive 6-Image Campus Life Snapshot Gallery (Gallery1.jpg - Gallery6.jpg)
function initCampusGallery() {
  const spotlightImg = document.getElementById("spotlight-img");
  const spotlightCaption = document.getElementById("spotlight-caption");
  const thumbsContainer = document.getElementById("gallery-thumbs");

  if (!spotlightImg || !spotlightCaption || !thumbsContainer) return;

  const galleryItems = [
    {
      src: "Gallery1.jpg",
      title: "Sunset Campus Quad Hangout",
      caption: "Relaxing under Mauritian palm trees and string lights after class."
    },
    {
      src: "Gallery2.jpg",
      title: "ALC Late-Night Hackathon",
      caption: "Pizza, glowing code, and rubber-duck debugging sprints."
    },
    {
      src: "Gallery3.jpg",
      title: "Campus Art & Craft Pop-Up",
      caption: "Painting tote bags and making bracelets in the courtyard."
    },
    {
      src: "Gallery4.jpg",
      title: "Peer Study & Collaboration Tables",
      caption: "Working together on front-end prototypes outdoors."
    },
    {
      src: "Gallery5.jpg",
      title: "Indie Film & Animation Screening Night",
      caption: "Storyboarding and watching student shorts."
    },
    {
      src: "Gallery6.jpg",
      title: "Friday Chess & Board Game Lounge",
      caption: "Friendly strategy showdowns and popcorn."
    }
  ];

  galleryItems.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = index === 0 ? "gallery-thumb active" : "gallery-thumb";
    btn.setAttribute("aria-label", `Spotlight ${item.title}`);

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = `${item.title} — ${item.caption}`;
    btn.appendChild(img);

    btn.addEventListener("click", () => {
      spotlightImg.src = item.src;
      spotlightImg.alt = img.alt;
      spotlightCaption.innerHTML = `<strong>${item.title}</strong> — ${item.caption}`;

      document.querySelectorAll(".gallery-thumb").forEach((thumb) => {
        thumb.classList.remove("active");
      });
      btn.classList.add("active");
    });

    thumbsContainer.appendChild(btn);
  });
}

// 3. Featured Cards Layout on Home Page (works immediately even before data.js is added)
function initHomeFeaturedPreview() {
  const grid = document.getElementById("featured-grid");
  if (!grid || grid.children.length > 0) return;

  const featuredItems = [
    {
      id: "robotics-coding",
      title: "Robotics & Coding Club",
      category: "Tech & Innovation",
      mode: "Group",
      image: "Robotics & Coding Club.jpg",
      alt: "Robot holding a coffee mug next to a laptop and curious cat in the Robotics & Coding Club",
      shortSummary: "Build mini-bots, debug C++ & Python projects, and fuel up on coffee with fellow coders.",
      fullDescription: "Join incoming engineers and curious beginners every Thursday to build autonomous rovers, practice C++ and Python fundamentals, and solve hardware challenges together.",
      schedule: "Thursdays, 6:00 PM – 8:00 PM",
      location: "Innovation Lab B, Ground Floor"
    },
    {
      id: "lofi-coding-sprint",
      title: "Late-Afternoon Lo-Fi & Solo Coding Sprint",
      category: "Tech & Innovation",
      mode: "Solo",
      image: "Mauritian Campus View & Clean Desk.jpg",
      alt: "Solo student wearing headphones coding at a warm lamp desk overlooking a tropical Mauritian campus",
      shortSummary: "Quiet solo focus session with lo-fi beats, warm desk lamps, and tropical campus views.",
      fullDescription: "Reserve a window desk overlooking the Mauritian palm courtyard for a 90-minute distraction-free coding or study sprint with chill lo-fi music.",
      schedule: "Mon – Thu, 4:00 PM – 6:30 PM",
      location: "Quiet Study Wing, Window Pod 3"
    },
    {
      id: "book-reading-club",
      title: "Book & Cozy Reading Club",
      category: "Wellness & Outdoors",
      mode: "Solo / Group",
      image: "Book & Cozy Reading Club.jpg",
      alt: "Students reading in a sunlit lounge with a turtle wearing glasses beside a teacup",
      shortSummary: "Swap fantasy & romance favorites, sip herbal tea, and unwind in sunlit armchairs.",
      fullDescription: "Whether you want to discuss this month's fantasy pick or curl up quietly with your own novel and a warm mug of tea, our reading lounge is your cozy campus escape.",
      schedule: "Wednesdays, 3:30 PM – 5:00 PM",
      location: "Library Sunroom Lounge"
    }
  ];

  featuredItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.alt}">
      <div class="card-body">
        <div class="pill-row">
          <span class="pill">${item.category}</span>
          <span class="pill pill-mode">${item.mode}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.shortSummary}</p>
        <div class="read-more-box" hidden>
          <p style="margin-bottom: 0.4rem;">${item.fullDescription}</p>
          <div><strong>📅 When:</strong> ${item.schedule}<br><strong>📍 Where:</strong> ${item.location}</div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-outline read-toggle" aria-expanded="false">Read More ✨</button>
          <a href="details.html?id=${encodeURIComponent(item.id)}" class="btn btn-outline">Full Details</a>
        </div>
      </div>
    `;

    const readBtn = card.querySelector(".read-toggle");
    const moreBox = card.querySelector(".read-more-box");
    readBtn.addEventListener("click", () => {
      const isHidden = moreBox.hidden;
      moreBox.hidden = !isHidden;
      readBtn.textContent = isHidden ? "Show Less ▲" : "Read More ✨";
      readBtn.setAttribute("aria-expanded", String(isHidden));
    });

    grid.appendChild(card);
  });
}