// Chart.js - Reach Bar Chart
const reachCtx = document.getElementById('reachChart').getContext('2d');
new Chart(reachCtx, {
  type: 'bar',
  data: {
    labels: ['1', '3', '5', '7', '9', '11', '13', '15', '17', '19', '21', '23', '25', '27', '29'],
    datasets: [{
      label: 'Reach',
      data: [12, 19, 15, 22, 18, 25, 20, 28, 24, 30, 26, 32, 29, 35, 31],
      backgroundColor: '#3578B8',
      borderRadius: 8,
      hoverBackgroundColor: '#FACC15'
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: '#F1F5F9' } },
      x: { grid: { display: false } }
    },
    animation: { duration: 1000, easing: 'easeOutQuart' }
  }
});

// Engagement Line Chart
const engagementCtx = document.getElementById('engagementChart').getContext('2d');
new Chart(engagementCtx, {
  type: 'line',
  data: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: 'Engagement %',
      data: [32, 38, 41, 43],
      borderColor: '#FACC15',
      backgroundColor: 'rgba(250, 204, 21, 0.2)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#3578B8',
      pointBorderWidth: 3,
      pointHoverRadius: 8
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, max: 50, grid: { color: '#F1F5F9' } },
      x: { grid: { display: false } }
    }
  }
});

// Followers Donut Chart
const followersCtx = document.getElementById('followersChart').getContext('2d');
new Chart(followersCtx, {
  type: 'doughnut',
  data: {
    labels: ['Instagram', 'Facebook', 'LinkedIn', 'Twitter'],
    datasets: [{
      data: [33.3, 7.6, 1.1, 0.6],
      backgroundColor: ['#E1306C', '#1877F2', '#0A66C2', '#1DA1F2'],
      borderWidth: 0,
      hoverOffset: 15
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 15, font: { size: 12 } }
      }
    },
    cutout: '60%'
  }
});

// Platform filter interaction
const platformBtns = document.querySelectorAll('.platform-btn');
platformBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    platformBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});