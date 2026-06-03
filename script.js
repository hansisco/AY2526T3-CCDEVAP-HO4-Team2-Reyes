Chart.defaults.font.family = "Arial";
Chart.defaults.color = "#333";

const scatterCtx = document.getElementById('scatterChart');
const bubbleCtx = document.getElementById('bubbleChart');
const histCtx = document.getElementById('histogramChart');

new Chart(scatterCtx, {
    type: 'scatter',
    data: {
        datasets: [{
            label: 'Lead Time vs Distance',
            data: [
                { x: 1, y: 5 },
                { x: 2, y: 8 },
                { x: 5, y: 20 },
                { x: 8, y: 30 },
                { x: 12, y: 45 }
            ]
        }]
    },
    options: {
        scales: {
            x: { title: { display: true, text: 'Lead Time (days)' } },
            y: { title: { display: true, text: 'Distance (km)' } }
        }
    }
});

new Chart(bubbleCtx, {
    type: 'bubble',
    data: {
        datasets: [{
            label: 'Distance vs Cost vs Passengers',
            data: [
                { x: 10, y: 100, r: 5 },
                { x: 20, y: 180, r: 8 },
                { x: 35, y: 300, r: 12 },
                { x: 15, y: 130, r: 4 },
                { x: 50, y: 400, r: 10 }
            ]
        }]
    },
    options: {
        scales: {
            x: { title: { display: true, text: 'Distance (km)' } },
            y: { title: { display: true, text: 'Cost (PHP)' } }
        }
    }
});

new Chart(histCtx, {
    type: 'bar',
    data: {
        labels: ['1–2 hrs', '3–4 hrs', '5–6 hrs', '7–8 hrs'],
        datasets: [{
            label: 'Reservation Duration Frequency',
            data: [50, 90, 60, 30]
        }]
    },
    options: {
        scales: {
            x: { title: { display: true, text: 'Reservation Duration' } }, 
            y: { title: { display: true, text: 'Frequency' } }
        }
    }
});