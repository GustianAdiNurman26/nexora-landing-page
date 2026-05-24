// =========================
// LOADING SCREEN
// =========================
const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    if (loader) {
      loader.classList.add("hide");
    }
  }, 1800);
});

// =========================
// MOBILE NAVBAR
// =========================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-menu a");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (hamburger && navMenu) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });
});

// =========================
// REVEAL ON SCROLL
// =========================
const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// =========================
// ACTIVE NAV LINK
// =========================
const sections = document.querySelectorAll("section[id]");

const activeNavLink = () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
};

window.addEventListener("scroll", activeNavLink);

// =========================
// STATS COUNTER
// =========================
const counters = document.querySelectorAll("[data-count]");
let counterStarted = false;

const startCounter = () => {
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-count"));
    let count = 0;
    const speed = 24;
    const increment = Math.ceil(target / 45);

    const updateCounter = () => {
      count += increment;

      if (count >= target) {
        counter.textContent = target;
      } else {
        counter.textContent = count;
        setTimeout(updateCounter, speed);
      }
    };

    updateCounter();
  });
};

const checkCounterPosition = () => {
  const statsSection = document.querySelector(".stats");

  if (!statsSection) return;

  const statsTop = statsSection.getBoundingClientRect().top;

  if (statsTop < window.innerHeight - 120 && !counterStarted) {
    startCounter();
    counterStarted = true;
  }
};

window.addEventListener("scroll", checkCounterPosition);
window.addEventListener("load", checkCounterPosition);

// =========================
// OPPORTUNITY FILTER & SEARCH
// =========================
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const opportunityCards = document.querySelectorAll(".op-card");

let activeFilter = "all";

const filterOpportunities = () => {
  if (!searchInput) return;

  const searchValue = searchInput.value.toLowerCase().trim();

  opportunityCards.forEach((card) => {
    const category = card.getAttribute("data-category");
    const title = card.querySelector("h3").textContent.toLowerCase();
    const company = card.querySelector(".company").textContent.toLowerCase();
    const description = card
      .querySelector("p:last-of-type")
      .textContent.toLowerCase();

    const matchFilter = activeFilter === "all" || category === activeFilter;

    const matchSearch =
      title.includes(searchValue) ||
      company.includes(searchValue) ||
      description.includes(searchValue);

    if (matchFilter && matchSearch) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    activeFilter = button.getAttribute("data-filter");
    filterOpportunities();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", filterOpportunities);
}

// =========================
// READINESS TRACKER
// =========================
const tasks = document.querySelectorAll(".task");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const resetTracker = document.getElementById("resetTracker");

const saveTracker = () => {
  const taskStatus = [];

  tasks.forEach((task) => {
    taskStatus.push(task.checked);
  });

  localStorage.setItem("nexoraTracker", JSON.stringify(taskStatus));
};

const loadTracker = () => {
  const savedTasks = JSON.parse(localStorage.getItem("nexoraTracker"));

  if (savedTasks) {
    tasks.forEach((task, index) => {
      task.checked = savedTasks[index] || false;
    });
  }
};

const updateProgress = () => {
  if (!progressBar || !progressText || tasks.length === 0) return;

  const checkedTasks = document.querySelectorAll(".task:checked").length;
  const totalTasks = tasks.length;
  const progress = Math.round((checkedTasks / totalTasks) * 100);

  progressBar.style.width = `${progress}%`;
  progressText.textContent = `${progress}%`;

  saveTracker();
};

tasks.forEach((task) => {
  task.addEventListener("change", updateProgress);
});

if (resetTracker) {
  resetTracker.addEventListener("click", () => {
    tasks.forEach((task) => {
      task.checked = false;
    });

    localStorage.removeItem("nexoraTracker");
    updateProgress();
  });
}

loadTracker();
updateProgress();

// =========================
// FAQ ACCORDION
// =========================
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    faqItems.forEach((faq) => {
      if (faq !== item) {
        faq.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});

// =========================
// JOIN FORM LOCAL STORAGE
// =========================
const joinForm = document.getElementById("joinForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const interest = document.getElementById("interest");
const formMessage = document.getElementById("formMessage");
const clearData = document.getElementById("clearData");

const loadFormData = () => {
  const savedData = JSON.parse(localStorage.getItem("nexoraUser"));

  if (savedData && fullName && email && interest) {
    fullName.value = savedData.name || "";
    email.value = savedData.email || "";
    interest.value = savedData.interest || "";
  }
};

if (joinForm) {
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const userData = {
      name: fullName.value.trim(),
      email: email.value.trim(),
      interest: interest.value,
    };

    localStorage.setItem("nexoraUser", JSON.stringify(userData));

    formMessage.textContent = "Success! Your mission data has been saved.";
    formMessage.classList.add("show");

    joinForm.classList.add("success");

    setTimeout(() => {
      joinForm.classList.remove("success");
    }, 900);
  });
}

if (clearData) {
  clearData.addEventListener("click", () => {
    localStorage.removeItem("nexoraUser");

    fullName.value = "";
    email.value = "";
    interest.value = "";

    formMessage.textContent = "Saved data has been cleared.";
  });
}

loadFormData();

// =========================
// BACK TO TOP BUTTON
// =========================
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  if (!backTop) return;

  if (window.scrollY > 500) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});

if (backTop) {
  backTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// =========================
// VIEW MISSION MODAL - AUTO CREATE
// =========================
const missionButtons = document.querySelectorAll(".op-card button");

const modalHTML = `
  <div class="mission-modal" id="missionModal">
    <div class="mission-box">
      <button class="mission-close" id="missionClose">×</button>

      <span class="mission-label" id="modalCategory"></span>
      <h2 id="modalTitle"></h2>
      <p id="modalCompany"></p>

      <div class="mission-info">
        <p id="modalDesc"></p>
      </div>

      <a href="#tracker" class="btn primary" id="modalAction">
        Prepare Tracker
      </a>
    </div>
  </div>
`;

document.body.insertAdjacentHTML("beforeend", modalHTML);

const missionModal = document.getElementById("missionModal");
const missionClose = document.getElementById("missionClose");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalCompany = document.getElementById("modalCompany");
const modalDesc = document.getElementById("modalDesc");
const modalAction = document.getElementById("modalAction");

missionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".op-card");

    modalCategory.textContent = card.querySelector("span").textContent;
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalCompany.textContent = card.querySelector(".company").textContent;
    modalDesc.textContent = card.querySelector("p:last-of-type").textContent;

    missionModal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

function closeMissionModal() {
  missionModal.classList.remove("active");
  document.body.style.overflow = "auto";
}

missionClose.addEventListener("click", closeMissionModal);

missionModal.addEventListener("click", (event) => {
  if (event.target === missionModal) {
    closeMissionModal();
  }
});

modalAction.addEventListener("click", closeMissionModal);