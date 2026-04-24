document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Logic ---
    const navLinks = document.querySelectorAll('.nav-links li');
    const views = document.querySelectorAll('.view');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Switch view
            const targetId = link.getAttribute('data-target');
            views.forEach(view => {
                view.classList.remove('active');
                if (view.id === targetId) {
                    view.classList.add('active');
                    // Trigger animations for the active view
                    if(targetId === 'insights') renderChart();
                }
            });
        });
    });

    // --- Context-Aware Logic (Time of Day) ---
    const updateContextMeal = () => {
        const hour = new Date().getHours();
        let mealType = 'Snack';
        let suggestedMeal = {};

        if (hour >= 5 && hour < 11) {
            mealType = 'Breakfast';
            suggestedMeal = {
                name: "Avocado & Egg Toast",
                img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&q=80",
                cal: "320 kcal",
                desc: "High protein, healthy fats to start your day.",
                tags: ["High Protein", "Quick"]
            };
        } else if (hour >= 11 && hour < 16) {
            mealType = 'Lunch';
            suggestedMeal = {
                name: "Quinoa Power Bowl",
                img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80",
                cal: "450 kcal",
                desc: "Balanced macros to keep your energy up.",
                tags: ["Vegan", "High Fiber"]
            };
        } else if (hour >= 16 && hour < 22) {
            mealType = 'Dinner';
            suggestedMeal = {
                name: "Grilled Salmon & Asparagus",
                img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80",
                cal: "520 kcal",
                desc: "Rich in Omega-3 for recovery and sleep.",
                tags: ["Keto", "Low Carb"]
            };
        } else {
            mealType = 'Late Snack';
            suggestedMeal = {
                name: "Greek Yogurt & Berries",
                img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80",
                cal: "150 kcal",
                desc: "Light and protein-rich before bed.",
                tags: ["Low Calorie"]
            };
        }

        document.getElementById('meal-time-label').innerText = mealType;
        
        const container = document.getElementById('context-meal-container');
        container.innerHTML = `
            <div class="meal-card" onclick="alert('Viewing recipe for ${suggestedMeal.name}')">
                <img src="${suggestedMeal.img}" alt="${suggestedMeal.name}" class="meal-img">
                <div class="meal-info">
                    <h4>${suggestedMeal.name}</h4>
                    <p>${suggestedMeal.desc}</p>
                    <div class="meal-meta">
                        <span><i class="fa-solid fa-fire"></i> ${suggestedMeal.cal}</span>
                        ${suggestedMeal.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    };

    updateContextMeal();

    // --- Mock Data Injection: Recommendations ---
    const meals = [
        { name: "Chicken Pesto Pasta", cal: "550", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&q=80", desc: "Whole wheat pasta with lean chicken breast." },
        { name: "Mediterranean Salad", cal: "320", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80", desc: "Fresh greens with feta, olives, and olive oil." },
        { name: "Berry Protein Smoothie", cal: "250", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&q=80", desc: "Whey protein with mixed berries and almond milk." },
        { name: "Turkey Wraps", cal: "400", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80", desc: "Low-carb tortillas with sliced turkey and avocado." }
    ];

    const mealsGrid = document.getElementById('meals-grid-container');
    meals.forEach(meal => {
        mealsGrid.innerHTML += `
            <div class="glass-card full-meal-card">
                <img src="${meal.img}" class="full-meal-img" alt="${meal.name}">
                <div class="full-meal-content">
                    <h3>${meal.name}</h3>
                    <p class="desc">${meal.desc}</p>
                    <div class="meal-meta">
                        <span><i class="fa-solid fa-fire"></i> ${meal.cal} kcal</span>
                        <button class="btn-primary" style="padding: 0.4rem 1rem; margin-left: auto; font-size: 0.85rem;">Add</button>
                    </div>
                </div>
            </div>
        `;
    });

    // --- Chart Generation (Insights View) ---
    let chartRendered = false;
    const renderChart = () => {
        if (chartRendered) return;
        
        const chartContainer = document.getElementById('weekly-chart');
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const values = [1800, 2100, 1950, 2000, 2400, 2600, 1900]; // kcal
        const maxVal = 3000;

        days.forEach((day, index) => {
            const heightPercent = (values[index] / maxVal) * 100;
            // Over calorie goal on weekend (Sat) -> color red
            const color = values[index] > 2200 ? 'var(--accent-red)' : 'var(--accent-primary)';
            
            chartContainer.innerHTML += `
                <div class="bar-col">
                    <div class="bar" style="height: 0%; background: ${color}" data-height="${heightPercent}%"></div>
                    <span class="bar-label">${day}</span>
                </div>
            `;
        });

        // Animate bars
        setTimeout(() => {
            document.querySelectorAll('.bar').forEach(bar => {
                bar.style.height = bar.getAttribute('data-height');
            });
        }, 100);

        chartRendered = true;
    };

    // --- Simulate Scanner ---
    const scanBtn = document.getElementById('simulate-scan-btn');
    const scanResult = document.getElementById('scan-result');
    const scanLine = document.querySelector('.scan-line');

    scanBtn.addEventListener('click', () => {
        // Reset
        scanResult.classList.add('hidden');
        scanLine.style.animation = 'scan 0.5s infinite linear';
        scanBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Scanning...';
        
        setTimeout(() => {
            scanLine.style.animation = 'scan 2s infinite linear';
            scanBtn.innerHTML = '<i class="fa-solid fa-camera"></i> Simulate Scan';
            
            // Show result
            scanResult.classList.remove('hidden');
            scanResult.innerHTML = `
                <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80" alt="Burger" class="scan-result-img">
                <div style="flex:1">
                    <h3 style="color: var(--accent-red); margin-bottom: 0.5rem;">Unhealthy Choice Detected</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 1rem;">Cheeseburger (~850 kcal). High in saturated fats and sodium.</p>
                    
                    <h4 style="margin-bottom: 0.5rem; color: var(--accent-primary);">AI Recommendation</h4>
                    <div class="meal-card" style="margin:0;">
                        <div class="meal-info">
                            <h4>Grilled Chicken Wrap</h4>
                            <p>Try this alternative for half the calories and double the protein.</p>
                        </div>
                        <button class="btn-primary" style="padding: 0.4rem 1rem;">View Recipe</button>
                    </div>
                </div>
            `;
        }, 1500);
    });

});
