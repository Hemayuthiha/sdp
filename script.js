let running = false;
let timer;
let obstacleCount = 0;

const map = document.getElementById("map");

function createMap() {

    map.innerHTML = "";

    for (let i = 0; i < 100; i++) {

        let cell = document.createElement("div");

        cell.classList.add("cell");

        let random = Math.random();

        if (random > 0.8) {
            cell.classList.add("high");
        }

        else if (random > 0.5) {
            cell.classList.add("low");
        }

        map.appendChild(cell);
    }
}

function startMapping() {

    if (running) return;

    running = true;

    document.getElementById("systemStatus")
    .innerText = "Mapping Active";

    timer = setInterval(updateMapping, 1000);
}

function updateMapping() {

    createMap();

    let cells = document.querySelectorAll(".cell");

    obstacleCount = 0;

    cells.forEach(cell => {

        let random = Math.random();

        if (random > 0.92) {

            cell.className = "cell obstacle";

            obstacleCount++;
        }

        else if (random > 0.65) {

            cell.className = "cell high";
        }

        else {

            cell.className = "cell low";
        }

    });

    document.getElementById("obstacles")
    .innerText = obstacleCount;

    document.getElementById("density")
    .innerText = Math.floor(Math.random() * 40 + 60) + "%";

    document.getElementById("resolution")
    .innerText = obstacleCount > 5 ? "High" : "Adaptive";
}

function stopMapping() {

    running = false;

    clearInterval(timer);

    document.getElementById("systemStatus")
    .innerText = "Stopped";
}

function resetMapping() {

    stopMapping();

    obstacleCount = 0;

    document.getElementById("systemStatus")
    .innerText = "Offline";

    document.getElementById("obstacles")
    .innerText = "0";

    document.getElementById("density")
    .innerText = "0%";

    document.getElementById("resolution")
    .innerText = "Normal";

    createMap();
}

createMap();