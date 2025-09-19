document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();


    const ctx = document.getElementById('revenueChart');
    if (ctx) {


        const revenue2022 = 87.3 / 2;
        const revenue2023 = 87.3;

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['2022年 (预估)', '2023年'],
                datasets: [{
                    label: '年收入 (百万新元)',
                    data: [revenue2022.toFixed(1), revenue2023.toFixed(1)],
                    backgroundColor: [
                        'rgba(148, 163, 184, 0.6)', // slate-400
                        'rgba(59, 130, 246, 0.6)'  // blue-500
                    ],
                    borderColor: [
                        'rgba(148, 163, 184, 1)',
                        'rgba(59, 130, 246, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return ` ${context.dataset.label}: ${context.raw} 百万新元`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '收入 (百万新元)'
                        }
                    }
                }
            }
        });
    }


    const sections = document.querySelectorAll('.report-section');
    const navLinks = document.querySelectorAll('#main-nav a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { rootMargin: "-50% 0px -50% 0px", threshold: 0 });

    sections.forEach(section => {
        observer.observe(section);
    });

});
