window.addEventListener("load", function () {
  console.log("Page loaded, initializing charts...");

  // Initialize all the charts
  createAlertsChart();
  createReportsChart();
  createKYCChart();
  createMandateChart();
  populateEventTable();
});

// Function to create the alerts mini chart
function createAlertsChart() {
  var ctx = document.getElementById("alertsChart").getContext("2d");

  // Sample data for alerts chart
  var alertsData = {
    labels: ["16", "17", "18", "19"],
    datasets: [
      {
        data: [300, 450, 250, 500],
        backgroundColor: ["#27ae60", "#27ae60", "#e74c3c", "#27ae60"],
        borderWidth: 0,
      },
    ],
  };

  new Chart(ctx, {
    type: "bar",
    data: alertsData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        x: {
          display: true,
          grid: {
            display: false,
          },
        },
        y: {
          display: false,
        },
      },
    },
  });
}

// Function to create reports donut chart
function createReportsChart() {
  var ctx = document.getElementById("reportsChart").getContext("2d");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      datasets: [
        {
          data: [75, 25],
          backgroundColor: ["#27ae60", "#ecf0f1"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: false,
      plugins: {
        legend: {
          display: false,
        },
      },
      cutout: "70%",
    },
  });
}

// Function to create KYC donut chart
function createKYCChart() {
  var ctx = document.getElementById("kycChart").getContext("2d");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      datasets: [
        {
          data: [85, 15],
          backgroundColor: ["#27ae60", "#ecf0f1"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: false,
      plugins: {
        legend: {
          display: false,
        },
      },
      cutout: "70%",
    },
  });
}

// Function to create the main line chart
function createMandateChart() {
  var ctx = document.getElementById("mandateChart").getContext("2d");

  // Sample data that matches the image
  var months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  var completedData = [
    2000, 2500, 3200, 3500, 3800, 2800, 2200, 2500, 3000, 3800, 4200, 4000,
  ];
  var pendingData = [
    2800, 2200, 2000, 1800, 2200, 3000, 3856, 3200, 2800, 3200, 3600, 4200,
  ];

  new Chart(ctx, {
    type: "line",
    data: {
      labels: months,
      datasets: [
        {
          label: "Completed",
          data: completedData,
          borderColor: "#27ae60",
          backgroundColor: "rgba(39, 174, 96, 0.1)",
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
        },
        {
          label: "Pending",
          data: pendingData,
          borderColor: "#e74c3c",
          backgroundColor: "rgba(231, 76, 60, 0.1)",
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: "index",
      },
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
        },
        y: {
          grid: {
            color: "#f1f1f1",
          },
          ticks: {
            callback: function (value) {
              if (value >= 1000) {
                return value / 1000 + "K";
              }
              return value;
            },
          },
        },
      },
    },
  });
}

// Function to populate the event table
function populateEventTable() {
  var tableBody = document.getElementById("eventTableBody");

  // Sample data for the table
  var events = [
    {
      name: "Event 1",
      process: 70,
      processColor: "green",
      timestamp: "26/11/2021, 21:12",
      origin: "Backend",
      mobile: "8967543251",
      remark: "Remark 1",
    },
    {
      name: "Event 2",
      process: 30,
      processColor: "red",
      timestamp: "26/11/2021, 21:12",
      origin: "Backend",
      mobile: "6567543251",
      remark: "Remark 1",
    },
    {
      name: "Event 3",
      process: 90,
      processColor: "green",
      timestamp: "26/11/2021, 21:12",
      origin: "Backend",
      mobile: "8767543251",
      remark: "Remark 1",
    },
    {
      name: "Event 4",
      process: 50,
      processColor: "red",
      timestamp: "26/11/2021, 21:12",
      origin: "Backend",
      mobile: "9367543251",
      remark: "Remark 1",
    },
  ];

  // Clear existing rows
  tableBody.innerHTML = "";

  // Add rows to table
  for (var i = 0; i < events.length; i++) {
    var event = events[i];
    var row = document.createElement("tr");

    row.innerHTML = `
                    <td>${event.name}</td>
                    <td>
                        <div class="progress-bar">
                            <div class="progress-fill progress-${event.processColor}" style="width: ${event.process}%"></div>
                        </div>
                        <div style="font-size: 12px; margin-top: 5px;">${event.process}%</div>
                    </td>
                    <td>${event.timestamp}</td>
                    <td>${event.origin}</td>
                    <td>${event.mobile}</td>
                    <td>${event.remark} <i class="fas fa-eye" style="color: #666; margin-left: 10px; cursor: pointer;"></i></td>
                `;

    tableBody.appendChild(row);
  }
}

// Add some click handlers like a junior developer would do
document.addEventListener("DOMContentLoaded", function () {
  // Handle navigation clicks
  var navLinks = document.querySelectorAll(".nav-link");
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all links
      var allLinks = document.querySelectorAll(".nav-link");
      for (var j = 0; j < allLinks.length; j++) {
        allLinks[j].classList.remove("active");
      }

      // Add active class to clicked link
      this.classList.add("active");
    });
  }

  // Handle year selector change
  var yearSelector = document.querySelector(".year-selector");
  if (yearSelector) {
    yearSelector.addEventListener("change", function () {
      console.log("Year changed to: " + this.value);
    });
  }
});
