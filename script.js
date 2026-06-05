const eventForm = document.getElementById("eventForm");
const eventList = document.getElementById("eventList");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

let events = [
  {
    name: "Tech Innovation Summit",
    date: "2026-06-20",
    description: "A technology event discussing AI, web development, and future innovations."
  },
  {
    name: "Business Meetup",
    date: "2026-05-10",
    description: "A networking event for entrepreneurs and business professionals."
  },
  {
    name: "Music Night",
    date: "2026-07-15",
    description: "An entertaining evening with live music performances."
  }
];

function displayEvents(filteredEvents = events) {
  eventList.innerHTML = "";

  filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

  filteredEvents.forEach((event, index) => {
    const today = new Date();
    const eventDate = new Date(event.date);

    const card = document.createElement("div");
    card.className = "event-card";

    if (eventDate < today) {
      card.classList.add("past-event");
    }

    card.innerHTML = `
      <h3>${event.name}</h3>
      <p><strong>Date:</strong> ${event.date}</p>
      <p>${event.description}</p>
      <button class="delete-btn" onclick="deleteEvent(${index})">Delete</button>
    `;

    eventList.appendChild(card);
  });
}

eventForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("eventName").value.trim();
  const date = document.getElementById("eventDate").value;
  const description = document.getElementById("eventDescription").value.trim();

  if (name === "" || date === "" || description === "") {
    warning.textContent = "Please fill all fields before adding an event.";
    return;
  }

  warning.textContent = "";

  events.push({
    name: name,
    date: date,
    description: description
  });

  eventForm.reset();
  displayEvents();
});

function deleteEvent(index) {
  events.splice(index, 1);
  displayEvents();
}

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchValue) ||
    event.date.includes(searchValue)
  );

  displayEvents(filteredEvents);
});

displayEvents();