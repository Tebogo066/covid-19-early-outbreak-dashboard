# COVID-19 Early Outbreak Dashboard (February–March 2020)

## Project Overview
This project is an interactive web dashboard developed to visualise the early COVID-19 outbreak from February to March 2020.

The dashboard allows users to select a country and explore confirmed cases, deaths, recoveries and active cases over time.

## Features
- Country selector for China, Italy, South Korea, United States and South Africa.
- Metric cards displaying confirmed cases, deaths, recoveries and active cases.
- Line chart showing cumulative confirmed cases, deaths and recoveries.
- Bar chart showing daily new cases.
- Interactive charts that update when a country is selected.
- Responsive dashboard layout.

## Technologies Used
- HTML
- CSS
- JavaScript
- Chart.js
- JSON dataset

## Data and Calculations

The dashboard reads COVID-19 data from `data/covid-19.json`.

**Active cases:**

Active cases = Confirmed cases − Deaths − Recoveries

**Daily new cases:**

Daily new cases = Current day's cumulative confirmed cases − Previous day's cumulative confirmed cases.

The first available day's new cases are treated as the cumulative total for that day. Missing dates should be handled carefully when calculating daily changes.

## How to Run the Dashboard
1. Download or clone this repository.
2. Keep `covid-19.json` inside the `data` folder.
3. Open `index.html` in a web browser.
4. Select a country to explore its outbreak trends.

## Testing
The dashboard should be tested using:
- China: February outbreak trend.
- Italy: rapid increase in March.
- South Africa: first reported case on 5 March 2020.
- Daily new cases calculations.
- Country selector and metric card updates.

## Project Status
The interactive COVID-19 dashboard has been developed with country selection, metric cards, a cumulative trend line chart and a daily new cases bar chart.

## Author
**Tebogo Makgakga**

Software Engineering Student

Project: COVID-19 Early Outbreak Dashboard (February–March 2020).
