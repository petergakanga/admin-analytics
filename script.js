// Dashboard JavaScript functionality
class BusinessDashboard {
    constructor() {
        this.charts = {};
        this.currentTheme = 'light';
        this.init();
    }

    init() {
        this.loadKPIs();
        this.loadTransactions();
        this.initializeCharts();
        this.setupEventListeners();
        this.setupThemeToggle();
    }

    // Load KPI data
    loadKPIs() {
        const { totalRevenue, totalSales, activeCustomers, growthRate } = businessData.kpis;
        
        document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
        document.getElementById('totalSales').textContent = formatNumber(totalSales);
        document.getElementById('activeCustomers').textContent = formatNumber(activeCustomers);
        document.getElementById('growthRate').textContent = `${growthRate}%`;
    }

    // Load recent transactions
    loadTransactions() {
        const tbody = document.querySelector('#transactionsTable tbody');
        tbody.innerHTML = '';

        businessData.recentTransactions.forEach(transaction => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${formatDate(transaction.date)}</td>
                <td>${transaction.customer}</td>
                <td>${formatCurrency(transaction.amount)}</td>
                <td><span class="status-badge status-${transaction.status}">${transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}</span></td>
            `;
            tbody.appendChild(row);
        });
    }

    // Initialize all charts
    initializeCharts() {
        this.createRevenueChart();
        this.createSalesChart();
        this.createDemographicsChart();
    }

    // Create revenue trend chart
    createRevenueChart() {
        const ctx = document.getElementById('revenueChart').getContext('2d');
        
        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: businessData.revenueTrend.labels.map(date => formatDate(date)),
                datasets: [{
                    label: 'Daily Revenue',
                    data: businessData.revenueTrend.data,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            maxTicksLimit: 7
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000) + 'K';
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    // Create sales by category chart
    createSalesChart() {
        const ctx = document.getElementById('salesChart').getContext('2d');
        
        this.charts.sales = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: businessData.salesByCategory.labels,
                datasets: [{
                    data: businessData.salesByCategory.data,
                    backgroundColor: businessData.salesByCategory.colors,
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }

    // Create demographics chart
    createDemographicsChart() {
        const ctx = document.getElementById('demographicsChart').getContext('2d');
        
        this.charts.demographics = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: businessData.demographics.labels,
                datasets: [{
                    data: businessData.demographics.data,
                    backgroundColor: businessData.demographics.colors,
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    // Setup event listeners
    setupEventListeners() {
        // Revenue timeframe selector
        document.getElementById('revenueTimeframe').addEventListener('change', (e) => {
            this.updateRevenueChart(e.target.value);
        });

        // Add hover effects to KPI cards
        document.querySelectorAll('.kpi-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(-2px)';
            });
        });
    }

    // Setup theme toggle
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;

        themeToggle.addEventListener('click', () => {
            if (this.currentTheme === 'light') {
                body.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                this.currentTheme = 'dark';
            } else {
                body.removeAttribute('data-theme');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                this.currentTheme = 'light';
            }
            
            // Update chart colors for theme
            this.updateChartsForTheme();
        });
    }

    // Update revenue chart based on timeframe
    updateRevenueChart(days) {
        const data = businessData.revenueTrend.data.slice(-parseInt(days));
        const labels = businessData.revenueTrend.labels.slice(-parseInt(days)).map(date => formatDate(date));
        
        this.charts.revenue.data.labels = labels;
        this.charts.revenue.data.datasets[0].data = data;
        this.charts.revenue.update('active');
    }

    // Update charts for theme changes
    updateChartsForTheme() {
        const textColor = this.currentTheme === 'dark' ? '#f9fafb' : '#1f2937';
        const gridColor = this.currentTheme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

        Object.values(this.charts).forEach(chart => {
            if (chart.options.scales) {
                if (chart.options.scales.x) {
                    chart.options.scales.x.ticks.color = textColor;
                    chart.options.scales.x.grid.color = gridColor;
                }
                if (chart.options.scales.y) {
                    chart.options.scales.y.ticks.color = textColor;
                    chart.options.scales.y.grid.color = gridColor;
                }
            }
            
            if (chart.options.plugins && chart.options.plugins.legend) {
                chart.options.plugins.legend.labels.color = textColor;
            }
            
            chart.update('none');
        });
    }

    // Animate metric bars
    animateMetricBars() {
        const metricFills = document.querySelectorAll('.metric-fill');
        metricFills.forEach((fill, index) => {
            setTimeout(() => {
                fill.style.width = fill.style.width;
            }, index * 200);
        });
    }

    // Real-time data simulation
    simulateRealTimeUpdates() {
        setInterval(() => {
            // Simulate small changes in KPIs
            const revenueElement = document.getElementById('totalRevenue');
            const currentRevenue = businessData.kpis.totalRevenue;
            const variation = Math.floor(Math.random() * 10000) - 5000;
            const newRevenue = currentRevenue + variation;
            
            businessData.kpis.totalRevenue = newRevenue;
            revenueElement.textContent = formatCurrency(newRevenue);
            
            // Add a subtle animation
            revenueElement.style.transform = 'scale(1.05)';
            setTimeout(() => {
                revenueElement.style.transform = 'scale(1)';
            }, 200);
        }, 30000); // Update every 30 seconds
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new BusinessDashboard();
    
    // Start real-time updates after 5 seconds
    setTimeout(() => {
        dashboard.simulateRealTimeUpdates();
    }, 5000);
    
    // Animate metric bars after page load
    setTimeout(() => {
        dashboard.animateMetricBars();
    }, 1000);
});

// Handle window resize for chart responsiveness
window.addEventListener('resize', () => {
    Object.values(window.dashboard?.charts || {}).forEach(chart => {
        chart.resize();
    });
});

// Export dashboard instance for debugging
window.dashboard = null;
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new BusinessDashboard();
});