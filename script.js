/* =========================
   ELEMENTS
========================= */

const header =
  document.getElementById("header");

const progressBar =
  document.getElementById("progressBar");

const menuToggle =
  document.getElementById("menuToggle");

const navLinks =
  document.getElementById("navLinks");

const navItems =
  document.querySelectorAll(".nav-link");

const sections =
  document.querySelectorAll("main section[id]");

const revealElements =
  document.querySelectorAll(".reveal");

const filterButtons =
  document.querySelectorAll(".filter");

const projectCards =
  document.querySelectorAll(".project-card");

const contactForm =
  document.getElementById("contactForm");

const formNote =
  document.getElementById("formNote");

const year =
  document.getElementById("year");


/* =========================
   FOOTER YEAR
========================= */

year.textContent =
  new Date().getFullYear();


/* =========================
   SCROLL UI
========================= */

function updateScrollUI() {

  const scrollTop =
    window.scrollY;

  const pageHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress =
    pageHeight > 0
      ? (scrollTop / pageHeight) * 100
      : 0;

  progressBar.style.width =
    `${progress}%`;


  /* Header */

  header.classList.toggle(
    "scrolled",
    scrollTop > 20
  );


  /* Active navigation */

  let currentSection =
    "home";


  sections.forEach((section) => {

    const sectionTop =
      section.offsetTop - 140;

    const sectionBottom =
      sectionTop +
      section.offsetHeight;


    if (
      scrollTop >= sectionTop &&
      scrollTop < sectionBottom
    ) {

      currentSection =
        section.id;

    }

  });


  navItems.forEach((item) => {

    const isActive =
      item.getAttribute("href") ===
      `#${currentSection}`;


    item.classList.toggle(
      "active",
      isActive
    );

  });

}


window.addEventListener(
  "scroll",
  updateScrollUI,
  {
    passive: true
  }
);


updateScrollUI();


/* =========================
   MOBILE MENU
========================= */

menuToggle.addEventListener(
  "click",
  () => {

    navLinks.classList.toggle(
      "open"
    );

  }
);


navItems.forEach((item) => {

  item.addEventListener(
    "click",
    () => {

      navLinks.classList.remove(
        "open"
      );

    }
  );

});


/* =========================
   SCROLL REVEAL
========================= */

const observer =
  new IntersectionObserver(

    (entries) => {

      entries.forEach(
        (entry) => {

          if (
            entry.isIntersecting
          ) {

            entry.target.classList.add(
              "visible"
            );


            observer.unobserve(
              entry.target
            );

          }

        }
      );

    },

    {
      threshold: 0.12
    }

  );


revealElements.forEach(
  (element) => {

    observer.observe(
      element
    );

  }
);


/* =========================
   PROJECT FILTER
========================= */

filterButtons.forEach(
  (button) => {

    button.addEventListener(
      "click",
      () => {

        const filter =
          button.dataset.filter;


        /* Active button */

        filterButtons.forEach(
          (btn) => {

            btn.classList.remove(
              "active"
            );

          }
        );


        button.classList.add(
          "active"
        );


        /* Filter projects */

        projectCards.forEach(
          (card) => {

            const category =
              card.dataset.category;


            const show =
              filter === "all" ||
              category === filter;


            card.classList.toggle(
              "hidden",
              !show
            );


            if (show) {

              card.classList.remove(
                "visible"
              );


              requestAnimationFrame(
                () => {

                  card.classList.add(
                    "visible"
                  );

                }
              );

            }

          }
        );

      }
    );

  }
);


/* =========================
   CONTACT FORM
========================= */

contactForm.addEventListener(
  "submit",
  (event) => {

    event.preventDefault();


    const name =
      document
        .getElementById("name")
        .value
        .trim();


    formNote.textContent =
      `Thanks, ${
        name || "there"
      }! This demo form is ready to connect to a backend or form service.`;


    contactForm.reset();

  }
);