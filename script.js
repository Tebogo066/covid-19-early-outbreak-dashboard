let lineChartInstance = null;
let dailyChartInstance = null;
async function loadData() {
    try {
        const response = await fetch("data/covid-19.json");
        const covidData = await response.json();

        const countries = covidData.countries;
        const countrySelect = document.querySelector("select");

        function updateDashboard() {
            const selectedCountry = countries.find(
                country => country.country === countrySelect.value
            );

            if (!selectedCountry) {
                console.error("Country not found");
                return;
            }

            const records = selectedCountry.data;
            const latestData = records[records.length - 1];

            const confirmed = latestData.confirmed;
            const deaths = latestData.deaths;
            const recovered = latestData.recovered;
            const active = confirmed - deaths - recovered;

            document.getElementById("confirmed").textContent =
                confirmed.toLocaleString();

            document.getElementById("deaths").textContent =
                deaths.toLocaleString();

            document.getElementById("recovered").textContent =
                recovered.toLocaleString();

            document.getElementById("active").textContent =
                active.toLocaleString();
                // Prepare chart labels and data
const labels = records.map(record => record.date);

const confirmedData = records.map(record => record.confirmed);
const deathsData = records.map(record => record.deaths);
const recoveredData = records.map(record => record.recovered);

// Remove old chart before creating a new one
if (lineChartInstance) {
    lineChartInstance.destroy();
}

// Create the line chart
lineChartInstance = new Chart(
    document.getElementById("lineChart"),
    {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "Confirmed Cases",
                    data: confirmedData,
                    borderColor: "blue"
                },
                {
                    label: "Deaths",
                    data: deathsData,
                    borderColor: "red"
                },
                {
                    label: "Recoveries",
                    data: recoveredData,
                    borderColor: "green"
                }
            ]
        }
    }
);

const dailyNewCases = records.map((record, index) => {
    if (index === 0) {
        return record.confirmed;
    }

    return Math.max(
        record.confirmed - records[index - 1].confirmed,
        0
    );
});

if (dailyChartInstance) {
    dailyChartInstance.destroy();
}

dailyChartInstance = new Chart(
    document.getElementById("dailyChart"),
    {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Daily New Cases",
                data: dailyNewCases,
                backgroundColor: "orange"
            }]
        }
    }
);


        }

        countrySelect.addEventListener("change", updateDashboard);

        updateDashboard();

        console.log("COVID-19 dashboard data loaded successfully!");

    } catch (error) {
        console.error("Error loading COVID-19 data:", error);
    }
}

loadData();