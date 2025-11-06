// Mock business data for the dashboard
const businessData = {
    // KPI Data
    kpis: {
        totalRevenue: 2847650,
        totalSales: 15847,
        activeCustomers: 8432,
        growthRate: 18.5
    },

    // Revenue trend data (last 30 days)
    revenueTrend: {
        labels: [
            '2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05',
            '2024-01-06', '2024-01-07', '2024-01-08', '2024-01-09', '2024-01-10',
            '2024-01-11', '2024-01-12', '2024-01-13', '2024-01-14', '2024-01-15',
            '2024-01-16', '2024-01-17', '2024-01-18', '2024-01-19', '2024-01-20',
            '2024-01-21', '2024-01-22', '2024-01-23', '2024-01-24', '2024-01-25',
            '2024-01-26', '2024-01-27', '2024-01-28', '2024-01-29', '2024-01-30'
        ],
        data: [
            85000, 92000, 78000, 105000, 98000, 112000, 89000, 94000, 87000, 101000,
            96000, 108000, 115000, 91000, 103000, 99000, 107000, 113000, 95000, 102000,
            118000, 106000, 97000, 111000, 104000, 109000, 116000, 98000, 105000, 121000
        ]
    },

    // Sales by category
    salesByCategory: {
        labels: ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Beauty'],
        data: [3250, 2890, 2100, 1650, 980, 1420],
        colors: [
            '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'
        ]
    },

    // Customer demographics
    demographics: {
        labels: ['18-25', '26-35', '36-45', '46-55', '56+'],
        data: [1520, 2840, 2100, 1450, 522],
        colors: [
            '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'
        ]
    },

    // Recent transactions
    recentTransactions: [
        {
            date: '2024-01-30',
            customer: 'John Smith',
            amount: 1250.00,
            status: 'completed'
        },
        {
            date: '2024-01-30',
            customer: 'Sarah Johnson',
            amount: 890.50,
            status: 'completed'
        },
        {
            date: '2024-01-29',
            customer: 'Mike Davis',
            amount: 2100.75,
            status: 'pending'
        },
        {
            date: '2024-01-29',
            customer: 'Emily Brown',
            amount: 675.25,
            status: 'completed'
        },
        {
            date: '2024-01-28',
            customer: 'David Wilson',
            amount: 1450.00,
            status: 'failed'
        },
        {
            date: '2024-01-28',
            customer: 'Lisa Anderson',
            amount: 320.80,
            status: 'completed'
        },
        {
            date: '2024-01-27',
            customer: 'Robert Taylor',
            amount: 1875.90,
            status: 'completed'
        },
        {
            date: '2024-01-27',
            customer: 'Jennifer Martinez',
            amount: 540.25,
            status: 'pending'
        }
    ],

    // Performance metrics
    performanceMetrics: {
        conversionRate: 3.2,
        customerSatisfaction: 4.8,
        returnRate: 2.1,
        marketShare: 18.5
    }
};

// Helper function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Helper function to format numbers
function formatNumber(number) {
    return new Intl.NumberFormat('en-US').format(number);
}

// Helper function to format dates
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });
}