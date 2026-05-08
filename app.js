const form = document.querySelector("#form")
const info = document.querySelector(".country-info")

form.addEventListener("submit", (event) => {
    event.preventDefault()
    const input = event.target[0].value.trim()

    if (!input) {
        renderState("Type a country name first.", "Empty search")
        return
    }

    renderState("Finding country information...", "Loading")
    getData(input)
    form.reset()
})


async function getData(country) {
    try {
        const data = await fetch(`https://restcountries.com/v3.1/name/${country}`)

        if (!data.ok) {
            throw new Error("Country not found")
        }

        const res = await data.json()
        const item = res[0]
        const countryName = item.name?.common || "Unknown country"
        const officialName = item.name?.official || countryName
        const capital = item.capital?.[0] || "No capital data"
        const coordinates = item.latlng?.length ? `${item.latlng[0]}, ${item.latlng[1]}` : "No coordinates"
        const region = item.region || "No region data"
        const timezone = item.timezones?.[0] || "No timezone data"
        const population = item.population ? item.population.toLocaleString() : "Unknown"

        info.innerHTML = `
            <article class="country-card">
                <div class="country-header">
                    <div>
                        <h2>${countryName}</h2>
                        <p>${officialName}</p>
                    </div>
                    <img class="flag" src="${item.flags?.png}" alt="Flag of ${countryName}">
                </div>
                <div class="stats">
                    <div class="stat">
                        <span>Capital</span>
                        <strong>${capital}</strong>
                    </div>
                    <div class="stat">
                        <span>Region</span>
                        <strong>${region}</strong>
                    </div>
                    <div class="stat">
                        <span>Timezone</span>
                        <strong>${timezone}</strong>
                    </div>
                    <div class="stat">
                        <span>Coordinates</span>
                        <strong>${coordinates}</strong>
                    </div>
                    <div class="stat">
                        <span>Population</span>
                        <strong>${population}</strong>
                    </div>
                </div>
            </article>
        `
    } catch (error) {
        console.log(error)
        renderState("Try another country name and check the spelling.", "Search failed")
    }
}

function renderState(message, title) {
    info.innerHTML = `
        <div class="state-card">
            <div>
                <strong>${title}</strong>
                ${message}
            </div>
        </div>
    `
}
