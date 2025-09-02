// dashboard.js

// Initialize charts when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializePieChart();
    initializeLineChart();
});

// Pie Chart for Operating Costs Distribution
function initializePieChart() {
    const pieCtx = document.getElementById('pieChart').getContext('2d');
    
    // Register custom plugin for percentage labels
    Chart.register({
        id: 'doughnutlabel',
        beforeDatasetsDraw(chart, args, pluginOptions) {
            const { ctx, data } = chart;
            ctx.save();
            
            data.datasets.forEach((dataset, i) => {
                chart.getDatasetMeta(i).data.forEach((datapoint, index) => {
                    const { x, y } = datapoint.tooltipPosition();
                    
                    ctx.textAlign = 'center';
                    ctx.font = 'bold 14px Arial';
                    ctx.fillStyle = 'white';
                    ctx.fillText(data.datasets[i].data[index] + '%', x, y);
                });
            });
        }
    });

    new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: ['Warehousing', 'Maintenance', 'Freight', 'Insurance'],
            datasets: [{
                data: [40, 38, 22, 20],
                backgroundColor: [
                    '#6366f1',  // Warehousing - Blue
                    '#1e293b',  // Maintenance - Dark Blue
                    '#f97316',  // Freight - Orange
                    '#84cc16'   // Insurance - Lime Green
                ],
                borderWidth: 0,
                cutout: '65%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#6b7280',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                animateScale: false,
                duration: 1000
            }
        }
    });
}

// Line Chart for FY23 Monthly Revenue
function initializeLineChart() {
    const lineCtx = document.getElementById('lineChart').getContext('2d');
    
    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['Jan 23', 'Feb 23', 'Mar 23', 'Apr 23', 'May 23'],
            datasets: [
                {
                    label: 'Target',
                    data: [9, 13, 10, 13, 12],
                    borderColor: '#f97316',
                    backgroundColor: '#f97316',
                    fill: false,
                    tension: 0.3,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#f97316',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    borderWidth: 3
                },
                {
                    label: 'Actual',
                    data: [12, 16.5, 15.5, 14, 17.5],
                    borderColor: '#6366f1',
                    backgroundColor: '#6366f1',
                    fill: false,
                    tension: 0.3,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#6366f1',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    borderWidth: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#6b7280',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y + 'M';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 20,
                    ticks: {
                        stepSize: 5,
                        callback: function(value) {
                            return '$' + value + 'M';
                        },
                        color: '#6b7280',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: '#f3f4f6',
                        lineWidth: 1
                    },
                    border: {
                        display: false
                    }
                },
                x: {
                    ticks: {
                        color: '#6b7280',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        display: false
                    },
                    border: {
                        display: false
                    }
                }
            },
            elements: {
                point: {
                    hoverBackgroundColor: '#ffffff'
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Utility functions for dashboard interactivity
function updateDateRange(range) {
    console.log('Date range updated to:', range);
    // Add logic to update charts based on date range
}

function addNewWidget() {
    console.log('Add new widget clicked');
    // Add logic to handle new widget addition
}

// Export functions if using modules
// export { initializePieChart, initializeLineChart, updateDateRange, addNewWidget };