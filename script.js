// ======================================
// ETHIOPIAN CALENDAR APP
// ======================================

const ETH_MONTHS = [
  "መስከረም", "ጥቅምት", "ኅዳር",
  "ታኅሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዝያ", "ግንቦት",
  "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"
];

const WEEKDAYS = [
  "እሑድ", "ሰኞ", "ማክሰኞ",
  "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"
];

// ======================================
// HOLIDAYS DATA
// ======================================

const HOLIDAYS = [
  // Orthodox
  {
    name: "እንቁጣጣሽ",
    date: "መስከረም 1",
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "🌼",
    note: "የአዲስ ዓመት በዓል"
  },
  {
    name: "መስቀል",
    date: "መስከረም 17",
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "🔥",
    note: "የመስቀል በዓል"
  },
  {
    name: "ገና",
    date: "ጥር 29",
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "🎄",
    note: "የልደት በዓል"
  },
  {
    name: "ጥምቀት",
    date: "ጥር 11",
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "💧",
    note: "የጥምቀት በዓል"
  },
  {
    name: "ፋሲካ",
    date: "በየዓመቱ ይለያያል",
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "✝️",
    note: "የትንሳኤ በዓል"
  },

  // Muslim
  {
    name: "ዒድ አልፈጥር",
    date: "በጨረቃ እይታ ይወሰናል",
    category: "muslim",
    categoryName: "ሙስሊም",
    icon: "🌙",
    note: "የረመዳን መጨረሻ በዓል"
  },
  {
    name: "ዒድ አልአድሃ",
    date: "በጨረቃ እይታ ይወሰናል",
    category: "muslim",
    categoryName: "ሙስሊም",
    icon: "🕌",
    note: "የአረፋ በዓል"
  },
  {
    name: "መውሊድ",
    date: "በጨረቃ እይታ ይወሰናል",
    category: "muslim",
    categoryName: "ሙስሊም",
    icon: "🌙",
    note: "የነቢዩ ሙሐመድ ልደት መታሰቢያ"
  },

  // Ethnic / Cultural
  {
    name: "ኢሬቻ",
    date: "በዓመትና በአካባቢ ይለያያል",
    category: "ethnic",
    categoryName: "ባህላዊ",
    icon: "🌳",
    note: "የኦሮሞ የምስጋና በዓል"
  },
  {
    name: "ፊቼ ጫምባላላ",
    date: "በዓመት ይለያያል",
    category: "ethnic",
    categoryName: "ባህላዊ",
    icon: "🎊",
    note: "የሲዳማ አዲስ ዓመት"
  },
  {
    name: "አሸንዳ",
    date: "በአካባቢና በዓመት ይለያያል",
    category: "ethnic",
    categoryName: "ባህላዊ",
    icon: "🌸",
    note: "በሰሜን ኢትዮጵያ የሚከበር ባህላዊ በዓል"
  },

  // National
  {
    name: "የአድዋ ድል በዓል",
    date: "የካቲት 23",
    category: "national",
    categoryName: "ብሔራዊ",
    icon: "🇪🇹",
    note: "የአድዋ ድል መታሰቢያ"
  },
  {
    name: "የሰራተኞች ቀን",
    date: "ሚያዝያ 23",
    category: "national",
    categoryName: "ብሔራዊ",
    icon: "👷",
    note: "ዓለም አቀፍ የሰራተኞች ቀን"
  }
];

// ======================================
// DATE FUNCTIONS
// ======================================

function utcDate(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day));
}

function isGregorianLeap(year) {
  return year % 4 === 0 &&
    (year % 100 !== 0 || year % 400 === 0);
}

function ethiopianNewYearGregorian(ethYear) {
  const gregorianYear = ethYear + 7;

  const day = isGregorianLeap(gregorianYear + 1)
    ? 12
    : 11;

  return utcDate(gregorianYear, 9, day);
}

function gregorianToEthiopian(date) {
  let ethYear = date.getUTCFullYear() - 7;

  let newYear = ethiopianNewYearGregorian(ethYear);

  if (date < newYear) {
    ethYear--;
    newYear = ethiopianNewYearGregorian(ethYear);
  }

  const difference = Math.floor(
    (date.getTime() - newYear.getTime()) / 86400000
  );

  const month = Math.floor(difference / 30);
  const day = (difference % 30) + 1;

  return {
    year: ethYear,
    month: month,
    day: day
  };
}

function ethiopianToGregorian(day, month, year) {
  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year)
  ) {
    return null;
  }

  if (month < 0 || month > 12 || year < 1) {
    return null;
  }

  const maxDay = month === 12
    ? (year % 4 === 3 ? 6 : 5)
    : 30;

  if (day < 1 || day > maxDay) {
    return null;
  }

  const newYear = ethiopianNewYearGregorian(year);

  return new Date(
    newYear.getTime() +
    (month * 30 + day - 1) * 86400000
  );
}

function formatGregorian(date) {
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

// ======================================
// HOME DATE
// ======================================

function getTodayUTC() {
  const now = new Date();

  return new Date(Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ));
}

function updateHome() {
  const today = getTodayUTC();
  const eth = gregorianToEthiopian(today);

  document.getElementById(
    "home-ethiopian-date"
  ).textContent =
    `${ETH_MONTHS[eth.month]} ${eth.day}, ${eth.year} ዓ.ም`;

  document.getElementById(
    "home-gregorian-date"
  ).textContent = formatGregorian(today);

  document.getElementById(
    "home-weekday"
  ).textContent = WEEKDAYS[today.getUTCDay()];
}

// ======================================
// ETHIOPIAN AND INTERNATIONAL CLOCK
// ======================================

function updateClock() {
  const now = new Date();

  // Ethiopia local time
  const ethiopiaTime = new Intl.DateTimeFormat(
    "en-GB",
    {
      timeZone: "Africa/Addis_Ababa",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }
  ).formatToParts(now);

  const hour = Number(
    ethiopiaTime.find(p => p.type === "hour").value
  );

  const minute = ethiopiaTime.find(
    p => p.type === "minute"
  ).value;

  const second = ethiopiaTime.find(
    p => p.type === "second"
  ).value;

  // Ethiopian clock: 06:00 international = 12:00 Ethiopian
  let ethHour = (hour + 6) % 12;

  if (ethHour === 0) {
    ethHour = 12;
  }

  const period =
    hour >= 6 && hour < 18 ? "ጠዋት / ቀን" : "ማታ / ሌሊት";

  document.getElementById(
    "ethiopian-clock"
  ).textContent =
    `${String(ethHour).padStart(2, "0")}:${minute}:${second}`;

  document.getElementById(
    "ethiopian-period"
  ).textContent = period;

  // International clock
  document.getElementById(
    "international-clock"
  ).textContent =
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Addis_Ababa",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(now);

  document.getElementById(
    "international-date"
  ).textContent =
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Addis_Ababa",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(now);
}

// ======================================
// NAVIGATION
// ======================================

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.remove("active");
  });

  const page = document.getElementById(
    `page-${pageName}`
  );

  if (page) {
    page.classList.add("active");
  }

  const nav = document.querySelector(
    `.nav-item[data-page="${pageName}"]`
  );

  if (nav) {
    nav.classList.add("active");
  }

  window.scrollTo(0, 0);
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

// ======================================
// ETHIOPIAN CALENDAR
// ======================================

const todayEth = gregorianToEthiopian(getTodayUTC());

let calendarYear = todayEth.year;
let calendarMonth = todayEth.month;
let selectedDay = todayEth.day;

function getMonthLength(month, year) {
  if (month === 12) {
    return year % 4 === 3 ? 6 : 5;
  }

  return 30;
}

function renderCalendar() {
  const title = document.getElementById(
    "calendar-month-title"
  );

  const yearTitle = document.getElementById(
    "calendar-year-title"
  );

  const grid = document.getElementById(
    "calendar-grid"
  );

  title.textContent = ETH_MONTHS[calendarMonth];
  yearTitle.textContent = `ዓ.ም ${calendarYear}`;

  grid.innerHTML = "";

  const firstDate = ethiopianToGregorian(
    1,
    calendarMonth,
    calendarYear
  );

  const firstWeekday = firstDate.getUTCDay();

  for (let i = 0; i < firstWeekday; i++) {
    const empty = document.createElement("div");
    empty.className = "calendar-empty";
    grid.appendChild(empty);
  }

  const totalDays = getMonthLength(
    calendarMonth,
    calendarYear
  );

  for (let day = 1; day <= totalDays; day++) {
    const button = document.createElement("button");

    button.className = "calendar-day";
    button.textContent = day;

    if (
      calendarYear === todayEth.year &&
      calendarMonth === todayEth.month &&
      day === todayEth.day
    ) {
      button.classList.add("today");
    }

    if (day === selectedDay) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectedDay = day;
      renderCalendar();
      showSelectedDate();
    });

    grid.appendChild(button);
  }

  showSelectedDate();
}

function showSelectedDate() {
  const output = document.getElementById(
    "selected-date-info"
  );

  const date = ethiopianToGregorian(
    selectedDay,
    calendarMonth,
    calendarYear
  );

  output.textContent =
    `${ETH_MONTHS[calendarMonth]} ${selectedDay}, ${calendarYear} ዓ.ም — ` +
    formatGregorian(date);
}

document.getElementById(
  "previous-month"
).addEventListener("click", () => {
  calendarMonth--;

  if (calendarMonth < 0) {
    calendarMonth = 12;
    calendarYear--;
  }

  selectedDay = 1;
  renderCalendar();
});

document.getElementById(
  "next-month"
).addEventListener("click", () => {
  calendarMonth++;

  if (calendarMonth > 12) {
    calendarMonth = 0;
    calendarYear++;
  }

  selectedDay = 1;
  renderCalendar();
});

// ======================================
// DATE CONVERTER
// ======================================

const gregorianInput = document.getElementById(
  "gregorian-input"
);

const now = new Date();

gregorianInput.value =
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

document.getElementById(
  "gregorian-convert"
).addEventListener("click", () => {
  if (!gregorianInput.value) {
    document.getElementById(
      "gregorian-result"
    ).textContent = "እባክዎ ቀን ይምረጡ።";

    return;
  }

  const parts = gregorianInput.value.split("-").map(Number);

  const date = new Date(Date.UTC(
    parts[0],
    parts[1] - 1,
    parts[2]
  ));

  const eth = gregorianToEthiopian(date);

  document.getElementById(
    "gregorian-result"
  ).textContent =
    `${ETH_MONTHS[eth.month]} ${eth.day}, ${eth.year} ዓ.ም`;
});

document.getElementById(
  "ethiopian-convert"
).addEventListener("click", () => {
  const day = Number(
    document.getElementById("eth-day").value
  );

  const month = Number(
    document.getElementById("eth-month").value
  );

  const year = Number(
    document.getElementById("eth-year").value
  );

  const result = document.getElementById(
    "ethiopian-result"
  );

  const date = ethiopianToGregorian(day, month, year);

  if (!date) {
    result.textContent = "የገባው ቀን ትክክል አይደለም።";
    return;
  }

  result.textContent = formatGregorian(date);
});

// ======================================
// HOLIDAY FILTER
// ======================================

function renderHolidays(category = "all") {
  const list = document.getElementById("holiday-list");

  list.innerHTML = "";

  const filtered = category === "all"
    ? HOLIDAYS
    : HOLIDAYS.filter(
        holiday => holiday.category === category
      );

  filtered.forEach(holiday => {
    const item = document.createElement("div");

    item.className = "holiday-item";

    const symbol = document.createElement("span");
    symbol.className = "holiday-symbol";
    symbol.textContent = holiday.icon;

    const details = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = holiday.name;

    const date = document.createElement("small");
    date.textContent = holiday.date;

    const categoryLabel = document.createElement("span");
    categoryLabel.className = "holiday-category";
    categoryLabel.textContent = holiday.categoryName;

    const note = document.createElement("p");
    note.className = "muted";
    note.textContent = holiday.note;

    details.append(name, date, categoryLabel, note);
    item.append(symbol, details);

    list.appendChild(item);
  });

  if (filtered.length === 0) {
    list.textContent = "ምንም በዓል አልተገኘም።";
  }
}

document.querySelectorAll(".holiday-filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".holiday-filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    renderHolidays(button.dataset.category);
  });
});

// ======================================
// SERVICE WORKER
// ======================================

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        console.log("Service Worker registered");
      })
      .catch(error => {
        console.log("Service Worker error:", error);
      });
  });
}

// ======================================
// START APP
// ======================================

updateHome();
updateClock();
setInterval(updateClock, 1000);

renderCalendar();
renderHolidays();