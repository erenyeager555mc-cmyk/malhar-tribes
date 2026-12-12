(() => {
  "use strict";

  const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const SCHEDULES = {
    restaurant: {
      heading: "Dining & Full Bar Hours",
      sub: "Open-air Goa-shack courtyard & AC lounge",
      badge: "Till 1:30 AM",
      rows: {
        Monday: "11:30 AM – 3:00 PM · 6:00 PM – 1:30 AM",
        Tuesday: "11:30 AM – 3:00 PM · 6:00 PM – 1:30 AM",
        Wednesday: "11:30 AM – 3:00 PM · 6:00 PM – 1:30 AM",
        Thursday: "11:30 AM – 3:00 PM · 6:00 PM – 1:30 AM",
        Friday: "11:00 AM – 1:30 AM (All Day)",
        Saturday: "11:00 AM – 1:30 AM (All Day)",
        Sunday: "11:00 AM – 1:30 AM (All Day)",
      },
    },
    lunch: {
      heading: "Coastal Lunch & Thali Hours",
      sub: "Midday Malwani thalis & family dining",
      badge: "Afternoon Session",
      rows: {
        Monday: "11:30 AM – 3:00 PM",
        Tuesday: "11:30 AM – 3:00 PM",
        Wednesday: "11:30 AM – 3:00 PM",
        Thursday: "11:30 AM – 3:00 PM",
        Friday: "11:00 AM – 4:00 PM (All-Day Kitchen)",
        Saturday: "11:00 AM – 4:00 PM (All-Day Kitchen)",
        Sunday: "11:00 AM – 4:00 PM (All-Day Kitchen)",
      },
    },
    liveMusic: {
      heading: "Live Acoustic Music & Late Bar",
      sub: "Unplugged sets post 8:00 PM · Full bar till 1:30 AM",
      badge: "Post 8:00 PM",
      rows: {
        Monday: "6:00 PM – 1:30 AM (Live Music Post 8 PM)",
        Tuesday: "6:00 PM – 1:30 AM (Live Music Post 8 PM)",
        Wednesday: "6:00 PM – 1:30 AM (Live Music Post 8 PM)",
        Thursday: "6:00 PM – 1:30 AM (Live Music Post 8 PM)",
        Friday: "6:00 PM – 1:30 AM (Peak Live Night)",
        Saturday: "6:00 PM – 1:30 AM (Peak Live Night)",
        Sunday: "6:00 PM – 1:30 AM (Evening Unplugged)",
      },
    },
  };

  const ZONES = {
    courtyard: {
      img: "assets/images/hero-shack-ambience.jpg",
      alt: "Open-air Goa-shack courtyard with bamboo pergola and string lights at Malhar Tribes",
      title: "The Goa-Shack Courtyard",
      desc: "Bamboo-thatched roofs, warm Edison string lights, terracotta lanterns, and lush palms — an effortless coastal escape right in the heart of Andheri East.",
    },
    music: {
      img: "assets/images/live-music-evening.jpg",
      alt: "Live acoustic guitarist and vocalist performing under Edison lights at Malhar Tribes",
      title: "The Live Unplugged Stage",
      desc: "Settle in close to our acoustic musicians post 8:00 PM for Bollywood unplugged, coastal classics, and energetic Friday–Sunday group evenings.",
    },
    bar: {
      img: "assets/images/bar-coastal-cocktails.jpg",
      alt: "Signature Kokum Spice Margarita and Smoked Pineapple cocktail on the Malhar Tribes bar",
      title: "Full Bar & AC Dining Hall",
      desc: "Cool indoor seating paired with an extensive bar pouring kokum-infused cocktails, smoked sours, chilled draught beers, and classic spirits till 1:30 AM.",
    },
  };

  const FEATURED_PLATES = [
    {
      name: "Malwani Surmai & Seafood Thali",
      price: "₹600 – ₹900",
      cat: "seafood",
      badge: "Coastal Icon",
      img: "assets/images/dish-seafood-thali.jpg",
      desc: "Rava-crusted Surmai tawa fry, Goan fish curry, chilled solkadhi, soft bhakris & steamed rice.",
      signature: true,
      veg: false,
      spicy: true,
    },
    {
      name: "Butter Garlic Crab & Prawns",
      price: "₹650 – ₹950",
      cat: "seafood",
      badge: "House Signature",
      img: "assets/images/dish-butter-garlic-crab.jpg",
      desc: "Whole crab & jumbo prawns tossed in browned garlic butter, curry leaves & cracked pepper.",
      signature: true,
      veg: false,
      spicy: false,
    },
    {
      name: "Chicken Ghee Roast & Kombdi Vade",
      price: "₹450 – ₹620",
      cat: "mains",
      badge: "Most Ordered",
      img: "assets/images/dish-ghee-roast-vade.jpg",
      desc: "Fiery Mangalorean ghee roast paired with crisp puffed multigrain vade & Sri Lankan coconut gravy.",
      signature: true,
      veg: false,
      spicy: true,
    },
    {
      name: "Stuffed Bombil & Coastal Crunch",
      price: "₹400 – ₹450",
      cat: "seafood",
      badge: "Starter Favorite",
      img: "assets/images/dish-starters-spread.jpg",
      desc: "Golden crisp Bombay duck paired with tangy chutneys alongside house starter platters.",
      signature: true,
      veg: false,
      spicy: true,
    },
    {
      name: "Kokum & Smoked Pineapple Cocktails",
      price: "Full Bar Menu",
      cat: "bar-desserts",
      badge: "Craft Bar",
      img: "assets/images/bar-coastal-cocktails.jpg",
      desc: "House-spiced Kokum Margaritas, smoked tropical sours, chilled beers & classic bar pours.",
      signature: true,
      veg: true,
      spicy: false,
    },
    {
      name: "Tender Coconut Payasam",
      price: "House Dessert",
      cat: "bar-desserts",
      badge: "Cooling Finish",
      img: "assets/images/dessert-coconut-payasam.jpg",
      desc: "Chilled velvety Elaneer payasam layered with tender coconut slivers & roasted cashews.",
      signature: true,
      veg: true,
      spicy: false,
    },
  ];

  const MENU_GROUPS = [
    {
      id: "seafood",
      title: "Coastal Seafood & Thalis",
      sub: "Goan · Malwani · Mangalorean",
      items: [
        { name: "Surmai Tawa Fry / Pomfret Thali", price: "₹600 – ₹900+", desc: "Fresh catch spiced in coastal masala, pan-seared crisp with thali accompaniments.", tags: ["Most Ordered", "Spicy"] },
        { name: "Stuffed Bombil / Crispy Bombil Fry", price: "₹400 – ₹450", desc: "Local Bombay duck stuffed with green masala and rava-fried golden.", tags: ["Most Ordered"] },
        { name: "Butter Garlic Crab / Crab Sri Lankan", price: "₹650 – ₹950+", desc: "Rich garlic butter glaze or mild coconut-milk & green-chilli Sri Lankan gravy.", tags: ["Most Ordered"] },
        { name: "Squid Ghee Roast / Squid Chilly (Maklee)", price: "₹420 – ₹480", desc: "Tender coastal calamari tossed in roasted red chilli ghee or wok-seared spices.", tags: ["Spicy"] },
        { name: "Prawns Butter Garlic & Crab Thali", price: "₹450 – ₹900+", desc: "Juicy prawns in herb garlic butter or wholesome coastal crab feast.", tags: ["Most Ordered"] },
      ],
    },
    {
      id: "mains",
      title: "Chicken, Mutton & Coastal Curries",
      sub: "Served with Bhakri, Neer Dosa or Vade",
      items: [
        { name: "Sri Lankan Chicken", price: "₹450 – ₹580", desc: "Malhar Tribes favorite — tender chicken simmered in coconut milk & green chillies.", tags: ["Most Ordered"] },
        { name: "Chicken Ghee Roast", price: "₹420 – ₹480", desc: "Slow-roasted Mangalorean dry preparation rich in clarified butter & curry leaves.", tags: ["Most Ordered", "Spicy"] },
        { name: "Kombdi Vade & Chicken Malwani Masala", price: "₹450 – ₹620", desc: "Deeply spiced home-style Maharashtrian gravy paired with fluffy multigrain vade.", tags: ["Most Ordered", "Spicy"] },
        { name: "Mutton Keema Masala", price: "₹520 – ₹650", desc: "Slow-cooked spiced minced mutton finished with roasted aromatics & pav.", tags: ["Spicy"] },
        { name: "North Indian & Sichuan Wok Mains", price: "₹400 – ₹600", desc: "Classic butter chicken, tandoori platters & spicy Chinese stir-fries.", tags: [] },
      ],
    },
    {
      id: "veg",
      title: "Vegetarian Specials & Bar Bites",
      sub: "Coastal Veg · North Indian · Chaat",
      items: [
        { name: "Palak Papdi Chaat", price: "₹350 – ₹420", desc: "Crisp batter-fried spinach leaves topped with yogurt, tamarind & mint chutneys.", tags: ["Most Ordered", "Vegetarian"] },
        { name: "Beetroot Appam", price: "₹350 – ₹420", desc: "Lacy ruby-hued fermented rice hoppers served warm with coastal vegetable stew.", tags: ["Vegetarian"] },
        { name: "Malwani Veg & Paneer Specialties", price: "₹380 – ₹480", desc: "Cottage cheese & seasonal vegetables in roasted coconut-malwani gravies.", tags: ["Vegetarian", "Spicy"] },
        { name: "Crispy Wok & Tandoori Veg Starters", price: "₹360 – ₹450", desc: "Paneer tikka, honey chilli starters & bar-friendly sharing platters.", tags: ["Vegetarian"] },
      ],
    },
    {
      id: "bar-desserts",
      title: "Full Bar, Cocktails & Desserts",
      sub: "Cocktails · Draughts · Coastal Sweets",
      items: [
        { name: "Kokum Spice Margarita & Coastal Mixes", price: "Bar Menu", desc: "House infusions blending tangy Konkan kokum, tamarind & fresh citrus.", tags: ["Most Ordered", "Vegetarian"] },
        { name: "Chilled Beers, Spirits & Mocktails", price: "Bar Menu", desc: "Extensive restobar selection of domestic/imported beers & tropical mocktails.", tags: ["Vegetarian"] },
        { name: "Tender Coconut Payasam", price: "₹260 – ₹340", desc: "Chilled creamy Elaneer dessert studded with tender coconut & roasted nuts.", tags: ["Most Ordered", "Vegetarian"] },
        { name: "Gadbad Ice Cream & Tiramisu", price: "₹280 – ₹380", desc: "Coastal-style layered fruit sundae and classic coffee-soaked tiramisu.", tags: ["Vegetarian"] },
      ],
    },
  ];

  const GALLERY_PHOTOS = [
    { src: "assets/images/hero-shack-ambience.jpg", cat: "ambience", wide: true, caption: "Open-Air Goa-Shack Courtyard & Bamboo Canopy in Marol" },
    { src: "assets/images/live-music-evening.jpg", cat: "ambience", wide: true, caption: "Live Acoustic & Bollywood Unplugged Nights Post 8:00 PM" },
    { src: "assets/images/dish-seafood-thali.jpg", cat: "food", wide: false, caption: "Malwani Surmai Tawa Fry, Fish Curry & Solkadhi Thali" },
    { src: "assets/images/dish-butter-garlic-crab.jpg", cat: "food", wide: false, caption: "Butter Garlic Crab & Jumbo Prawns with Toasted Pav" },
    { src: "assets/images/dish-ghee-roast-vade.jpg", cat: "food", wide: false, caption: "Mangalorean Chicken Ghee Roast, Kombdi Vade & Sri Lankan Curry" },
    { src: "assets/images/dish-starters-spread.jpg", cat: "food", wide: false, caption: "Crispy Stuffed Bombil Fry & Palak Papdi Chaat" },
    { src: "assets/images/bar-coastal-cocktails.jpg", cat: "bar", wide: false, caption: "Signature Kokum Margarita & Smoked Pineapple Cocktails" },
    { src: "assets/images/dessert-coconut-payasam.jpg", cat: "bar", wide: false, caption: "Chilled Tender Coconut Payasam with Roasted Cashews" },
  ];

  function getMumbaiNow() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(new Date());
    const map = {};
    parts.forEach((p) => (map[p.type] = p.value));
    const h = Number(map.hour === "24" ? 0 : map.hour);
    const m = Number(map.minute);
    return { weekday: map.weekday || "Saturday", mins: h * 60 + m };
  }

  function updateLiveStatus() {
    const { weekday, mins } = getMumbaiNow();
    const isMonThu = ["Monday", "Tuesday", "Wednesday", "Thursday"].includes(weekday);

    let isOpen = false;
    let statusMsg = "";

    if (isMonThu) {
      const inLunch = mins >= 11 * 60 + 30 && mins < 15 * 60;
      const inDinner = mins >= 18 * 60 || mins < 90; // until 1:30 AM
      isOpen = inLunch || inDinner;
      if (inLunch) {
        statusMsg = `Open for Lunch · Until 3:00 PM (${weekday})`;
      } else if (inDinner) {
        statusMsg = `Open Now · Dinner & Bar Until 1:30 AM (${weekday})`;
      } else if (mins < 11 * 60 + 30) {
        statusMsg = `Opens Today at 11:30 AM (${weekday})`;
      } else {
        statusMsg = `Midday Break · Reopens at 6:00 PM (${weekday})`;
      }
    } else {
      isOpen = mins >= 11 * 60 || mins < 90;
      statusMsg = isOpen
        ? `Open All Day · Until 1:30 AM (${weekday})`
        : `Opens Today at 11:00 AM (${weekday})`;
    }

    const pill = document.getElementById("liveStatusPill");
    const text = document.getElementById("liveStatusText");
    const heroHours = document.getElementById("heroTodayHours");
    const todayTitle = document.getElementById("todayScheduleTitle");
    const todaySummary = document.getElementById("todayScheduleSummary");

    if (pill && text) {
      pill.classList.toggle("is-break", !isOpen);
      text.textContent = statusMsg;
    }
    if (heroHours) {
      heroHours.textContent = isMonThu ? "11:30–3 PM · 6–1:30 AM" : "11:00 AM – 1:30 AM";
    }
    if (todayTitle) {
      todayTitle.textContent = `${weekday} in Mumbai (IST)`;
    }
    if (todaySummary) {
      todaySummary.innerHTML = `
        <div class="today-cell">
          <span>Dining &amp; Bar</span>
          <strong>${SCHEDULES.restaurant.rows[weekday]}</strong>
        </div>
        <div class="today-cell">
          <span>Live Music</span>
          <strong>Post 8:00 PM</strong>
        </div>
      `;
    }

    return weekday;
  }

  function initZones() {
    const tabs = document.querySelectorAll(".zone-tab");
    const img = document.getElementById("zoneImg");
    const title = document.getElementById("zoneTitle");
    const desc = document.getElementById("zoneDesc");

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const z = ZONES[btn.dataset.zone];
        if (!z) return;
        tabs.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        img.src = z.img;
        img.alt = z.alt;
        title.textContent = z.title;
        desc.textContent = z.desc;
      });
    });
  }

  let activeCat = "all";
  let activeFilter = "all";
  let query = "";

  function renderMenu() {
    const photoGrid = document.getElementById("dishPhotoGrid");
    const cols = document.getElementById("menuColumns");
    const q = query.trim().toLowerCase();

    const matchedPlates = FEATURED_PLATES.filter((d) => {
      const catOk = activeCat === "all" || d.cat === activeCat;
      const filterOk =
        activeFilter === "all" ||
        (activeFilter === "signature" && d.signature) ||
        (activeFilter === "veg" && d.veg) ||
        (activeFilter === "spicy" && d.spicy);
      const qOk = !q || d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q);
      return catOk && filterOk && qOk;
    });

    if (matchedPlates.length > 0) {
      photoGrid.hidden = false;
      photoGrid.innerHTML = matchedPlates
        .map(
          (d) => `
          <article class="dish-card">
            <div class="dish-card__img">
              <img src="${d.img}" alt="${d.name}" loading="lazy" />
              <span class="dish-card__badge">${d.badge}</span>
            </div>
            <div class="dish-card__body">
              <div class="dish-card__top">
                <h3>${d.name}</h3>
                <span class="price-amber">${d.price}</span>
              </div>
              <p>${d.desc}</p>
            </div>
          </article>
        `
        )
        .join("");
    } else {
      photoGrid.hidden = true;
      photoGrid.innerHTML = "";
    }

    const matchedGroups = MENU_GROUPS.filter((g) => activeCat === "all" || g.id === activeCat)
      .map((g) => {
        const items = g.items.filter((it) => {
          const tagsStr = it.tags.join(" ").toLowerCase();
          const fOk =
            activeFilter === "all" ||
            (activeFilter === "signature" && tagsStr.includes("most ordered")) ||
            (activeFilter === "veg" && tagsStr.includes("vegetarian")) ||
            (activeFilter === "spicy" && tagsStr.includes("spicy"));
          const qOk = !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q);
          return fOk && qOk;
        });
        return { ...g, items };
      })
      .filter((g) => g.items.length > 0);

    if (matchedGroups.length === 0) {
      cols.innerHTML = `<div class="menu-empty">No dishes match "${query}". Try resetting filters or searching another coastal dish.</div>`;
      return;
    }

    cols.innerHTML = matchedGroups
      .map(
        (g) => `
        <div class="menu-box">
          <div class="menu-box__head">
            <h3>${g.title}</h3>
            <span>${g.sub}</span>
          </div>
          <div class="menu-list">
            ${g.items
              .map(
                (it) => `
              <div class="menu-row">
                <div>
                  <div class="menu-row__name">
                    <span>${it.name}</span>
                    ${it.tags
                      .map(
                        (t) =>
                          `<span class="tag-pill ${
                            t === "Most Ordered" ? "tag-pill--sig" : ""
                          }">${t}</span>`
                      )
                      .join("")}
                  </div>
                  <p class="menu-row__desc">${it.desc}</p>
                </div>
                <span class="price-amber">${it.price}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  function initMenu() {
    document.querySelectorAll(".menu-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.category;
        document.querySelectorAll(".menu-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMenu();
      });
    });

    document.querySelectorAll(".diet-chips .diet-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".diet-chips .diet-chip").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMenu();
      });
    });

    const input = document.getElementById("menuSearch");
    if (input) {
      input.addEventListener("input", (e) => {
        query = e.target.value;
        renderMenu();
      });
    }
    renderMenu();
  }

  function renderSchedule(key, today) {
    const s = SCHEDULES[key];
    if (!s) return;
    document.getElementById("schedHeading").textContent = s.heading;
    document.getElementById("schedSub").textContent = s.sub;
    document.getElementById("schedBadge").textContent = s.badge;

    document.getElementById("schedRows").innerHTML = DAYS.map((day) => {
      const isToday = day === today;
      return `
        <div class="sched-row ${isToday ? "is-today" : ""}">
          <span>${day}${isToday ? '<span class="today-badge">Today</span>' : ""}</span>
          <span>${s.rows[day]}</span>
        </div>
      `;
    }).join("");
  }

  function initSchedule(today) {
    const tabs = document.querySelectorAll(".schedule-tab");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        renderSchedule(btn.dataset.sched, today);
      });
    });
    renderSchedule("restaurant", today);
  }

  let activeGal = "all";
  let visiblePhotos = [...GALLERY_PHOTOS];
  let lbIdx = 0;

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    visiblePhotos = activeGal === "all" ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.cat === activeGal);
    grid.innerHTML = visiblePhotos
      .map(
        (p, idx) => `
        <button type="button" class="gal-item ${p.wide && activeGal === "all" ? "is-wide" : ""}" data-lb="${idx}" aria-label="View photo: ${p.caption}">
          <img src="${p.src}" alt="${p.caption}" loading="lazy" />
          <span>${p.caption}</span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".gal-item").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.lb)));
    });
  }

  function openLightbox(idx) {
    const lb = document.getElementById("lightboxModal");
    lbIdx = (idx + visiblePhotos.length) % visiblePhotos.length;
    const item = visiblePhotos[lbIdx];
    document.getElementById("lightboxImg").src = item.src;
    document.getElementById("lightboxImg").alt = item.caption;
    document.getElementById("lightboxCaption").textContent = item.caption;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    document.getElementById("lightboxModal").hidden = true;
    document.body.style.overflow = "";
  }

  function initGallery() {
    document.querySelectorAll(".gallery-filters .diet-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGal = btn.dataset.gal;
        document.querySelectorAll(".gallery-filters .diet-chip").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderGallery();
      });
    });

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxPrev").addEventListener("click", () => openLightbox(lbIdx - 1));
    document.getElementById("lightboxNext").addEventListener("click", () => openLightbox(lbIdx + 1));
    document.getElementById("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!document.getElementById("lightboxModal").hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
        if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
      }
      if (!document.getElementById("bookingModal").hidden && e.key === "Escape") {
        closeBooking();
      }
    });
    renderGallery();
  }

  function openBooking(preset) {
    const modal = document.getElementById("bookingModal");
    const dateInput = document.getElementById("bookingDate");
    const timeSel = document.getElementById("bookingTime");
    const zoneSel = document.getElementById("seatingZone");
    const sizeSel = document.getElementById("partySize");

    if (dateInput && !dateInput.value) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.value = today;
      dateInput.min = today;
    }

    if (preset === "live-music") {
      timeSel.value = "08:30 PM (Live Music Dinner)";
      zoneSel.value = "Near Live Music Stage";
    } else if (preset === "group") {
      sizeSel.value = "8–14 Guests (Group Table)";
      zoneSel.value = "Open-Air Goa Shack Courtyard";
    }

    document.getElementById("bookingFormState").hidden = false;
    document.getElementById("bookingSuccessState").hidden = true;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBooking() {
    document.getElementById("bookingModal").hidden = true;
    document.body.style.overflow = "";
  }

  function initBooking() {
    document.querySelectorAll("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", () => openBooking(btn.dataset.openBooking));
    });
    document.getElementById("closeBookingModal").addEventListener("click", closeBooking);
    document.getElementById("bookingModal").addEventListener("click", (e) => {
      if (e.target.id === "bookingModal") closeBooking();
    });
    document.getElementById("resetBookingBtn").addEventListener("click", () => {
      document.getElementById("bookingFormState").hidden = false;
      document.getElementById("bookingSuccessState").hidden = true;
    });

    document.getElementById("bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("guestName").value.trim();
      const phone = document.getElementById("guestPhone").value.trim();
      const date = document.getElementById("bookingDate").value;
      const time = document.getElementById("bookingTime").value;
      const size = document.getElementById("partySize").value;
      const zone = document.getElementById("seatingZone").value;
      const notes = document.getElementById("bookingNotes").value.trim();

      document.getElementById("bookingSummaryText").textContent =
        `${name} (${phone}) — ${size} on ${date} · ${time} (${zone})${notes ? ` · ${notes}` : ""}.`;

      const msg = encodeURIComponent(
        `Hello Malhar Tribes! Table reservation request:\n• Name: ${name}\n• Phone: ${phone}\n• Date: ${date}\n• Session: ${time}\n• Guests: ${size}\n• Seating: ${zone}${notes ? `\n• Notes: ${notes}` : ""}`
      );
      document.getElementById("whatsappLink").href = `https://wa.me/917666000444?text=${msg}`;

      document.getElementById("bookingFormState").hidden = true;
      document.getElementById("bookingSuccessState").hidden = false;
    });
  }

  function showToast(msg) {
    const t = document.getElementById("toastNotice");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => (t.hidden = true), 2600);
  }

  function initChrome() {
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    mobileBtn.addEventListener("click", () => {
      const next = !mobileNav.hidden;
      mobileNav.hidden = next;
      mobileBtn.setAttribute("aria-expanded", String(!next));
    });
    mobileNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    const copyBtn = document.getElementById("copyAddressBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = document.getElementById("fullAddressText").textContent.replace(/\s+/g, " ").trim();
        try {
          await navigator.clipboard.writeText(text);
          showToast("Marol address copied to clipboard!");
        } catch {
          showToast("Steelmade Industrial Estate, Marol Maroshi Rd, Andheri East");
        }
      });
    }

    const yr = document.getElementById("currentYear");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  const today = updateLiveStatus();
  initZones();
  initMenu();
  initSchedule(today);
  initGallery();
  initBooking();
  initChrome();
})();
