// ========================================
// CONSOLE EASTER EGGS
// ========================================

console.log('%c🚀 Uday Guha Portfolio', 'font-size:15px;font-weight:bold;color:#00d4ff;font-family:monospace;');
console.log('%cMechanical Engineer · AI/ML Developer · IEM Kolkata · CGPA 8.9', 'color:#8888aa;font-family:monospace;');
console.log('%c🐱 You found the cat! Click it for more messages.', 'color:#ff9966;font-family:monospace;');

// ========================================
// PAGE LOADER WITH TRIPLE FAILSAFE
// ========================================

const loader = document.getElementById('pageLoader');
const loaderProgress = document.getElementById('loaderProgress');
let loaderDismissed = false;

function dismissLoader() {
    if (loaderDismissed) return;
    loaderDismissed = true;
    
    loader.classList.add('hidden');
    setTimeout(() => {
        loader.style.display = 'none';
        initializeAllFeatures();
    }, 500);
}

// Animate progress bar
let progress = 0;
const progressInterval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);
        setTimeout(dismissLoader, 300);
    }
    loaderProgress.style.width = progress + '%';
}, 100);

// Failsafe 1: Hard timeout at 4 seconds
setTimeout(() => {
    if (!loaderDismissed) {
        console.warn('Loader force-dismissed by timeout');
        dismissLoader();
    }
}, 4000);

// Failsafe 2: Window load event
window.addEventListener('load', () => {
    setTimeout(() => {
        if (!loaderDismissed) {
            console.warn('Loader dismissed by window load');
            dismissLoader();
        }
    }, 1500);
});

// ========================================
// INITIALIZE ALL FEATURES (wrapped in try/catch)
// ========================================

function initializeAllFeatures() {
    try { initStarfield(); } catch(e) { console.error('Starfield failed:', e); }
    try { initBackgroundGlobe(); } catch(e) { console.error('Background globe failed:', e); }
    try { initSpaceshipCursor(); } catch(e) { console.error('Spaceship cursor failed:', e); }
    try { initNavbar(); } catch(e) { console.error('Navbar failed:', e); }
    try { initTypewriter(); } catch(e) { console.error('Typewriter failed:', e); }
    try { initScrollReveal(); } catch(e) { console.error('Scroll reveal failed:', e); }
    try { initStatCounters(); } catch(e) { console.error('Stat counters failed:', e); }
    try { initProjectCards(); } catch(e) { console.error('Project cards failed:', e); }
    try { initProjectModal(); } catch(e) { console.error('Project modal failed:', e); }
    try { initGlobeTransition(); } catch(e) { console.error('Globe transition failed:', e); }
    try { initConversationStarters(); } catch(e) { console.error('Conversation starters failed:', e); }
    try { initPeekingCat(); } catch(e) { console.error('Peeking cat failed:', e); }
    try { initSmoothScroll(); } catch(e) { console.error('Smooth scroll failed:', e); }
    try { initMobileMenu(); } catch(e) { console.error('Mobile menu failed:', e); }
}

// ========================================
// STARFIELD CANVAS + COMETS
// ========================================

function initStarfield() {
    const canvas = document.getElementById('spaceCanvas');
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create stars
    const stars = [];
    for (let i = 0; i < 220; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.2,
            alpha: Math.random(),
            twinkleSpeed: Math.random() * 0.02 + 0.01,
            twinklePhase: Math.random() * Math.PI * 2,
            driftSpeed: Math.random() * 0.1 + 0.05
        });
    }
    
    // Create comets array
    const comets = [];
    
    function spawnComet() {
        comets.push({
            x: Math.random() * canvas.width,
            y: -50,
            vx: Math.random() * 2 + 1,
            vy: Math.random() * 3 + 2,
            length: Math.random() * 60 + 40,
            alpha: 1
        });
    }
    
    // Spawn comet every 3 seconds
    setInterval(spawnComet, 3000);
    
    function animate() {
        // Semi-transparent fill for trail effect
        ctx.fillStyle = 'rgba(4, 4, 13, 0.20)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw stars
        stars.forEach(star => {
            star.twinklePhase += star.twinkleSpeed;
            star.alpha = 0.3 + Math.sin(star.twinklePhase) * 0.7;
            
            star.x += star.driftSpeed;
            if (star.x > canvas.width) star.x = 0;
            
            ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // Draw and update comets
        comets.forEach((comet, index) => {
            comet.x += comet.vx;
            comet.y += comet.vy;
            comet.alpha -= 0.005;
            
            if (comet.alpha <= 0 || comet.y > canvas.height + 50) {
                comets.splice(index, 1);
                return;
            }
            
            const gradient = ctx.createLinearGradient(
                comet.x, comet.y,
                comet.x - comet.vx * comet.length / 5,
                comet.y - comet.vy * comet.length / 5
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${comet.alpha})`);
            gradient.addColorStop(0.5, `rgba(0, 212, 255, ${comet.alpha * 0.6})`);
            gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(comet.x, comet.y);
            ctx.lineTo(
                comet.x - comet.vx * comet.length / 5,
                comet.y - comet.vy * comet.length / 5
            );
            ctx.stroke();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ========================================
// BACKGROUND GLOBE (WIREFRAME)
// ========================================

function initBackgroundGlobe() {
    const canvas = document.getElementById('globeCanvas');
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    let rotY = 0;
    const perspective = 900;
    const tiltX = 0.28;
    
    function project3D(x, y, z) {
        const rotatedY = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const rotatedZ = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        
        const finalX = x * Math.cos(rotY) - rotatedZ * Math.sin(rotY);
        const finalZ = x * Math.sin(rotY) + rotatedZ * Math.cos(rotY);
        
        const scale = perspective / (perspective + finalZ);
        return {
            x: finalX * scale,
            y: rotatedY * scale,
            z: finalZ,
            scale: scale
        };
    }
    
    function drawGlobe() {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) * 0.38;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Outer glow
        const glowGradient = ctx.createRadialGradient(
            centerX, centerY, radius * 0.8,
            centerX, centerY, radius * 1.4
        );
        glowGradient.addColorStop(0, 'rgba(0, 212, 255, 0.08)');
        glowGradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
        ctx.fillStyle = glowGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw latitude rings
        for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += Math.PI / 14) {
            const points = [];
            for (let lon = 0; lon <= Math.PI * 2; lon += Math.PI / 36) {
                const x = radius * Math.cos(lat) * Math.cos(lon);
                const y = radius * Math.sin(lat);
                const z = radius * Math.cos(lat) * Math.sin(lon);
                const projected = project3D(x, y, z);
                points.push(projected);
            }
            
            ctx.beginPath();
            points.forEach((p, i) => {
                const screenX = centerX + p.x;
                const screenY = centerY + p.y;
                const depth = (p.z + radius) / (radius * 2);
                const alpha = Math.max(0.1, depth * 0.5);
                
                if (i === 0) {
                    ctx.moveTo(screenX, screenY);
                } else {
                    ctx.lineTo(screenX, screenY);
                }
            });
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.3})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        
        // Draw longitude arcs
        for (let lon = 0; lon < Math.PI * 2; lon += Math.PI / 18) {
            const points = [];
            for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += Math.PI / 36) {
                const x = radius * Math.cos(lat) * Math.cos(lon);
                const y = radius * Math.sin(lat);
                const z = radius * Math.cos(lat) * Math.sin(lon);
                const projected = project3D(x, y, z);
                points.push(projected);
            }
            
            ctx.beginPath();
            points.forEach((p, i) => {
                const screenX = centerX + p.x;
                const screenY = centerY + p.y;
                const depth = (p.z + radius) / (radius * 2);
                
                if (i === 0) {
                    ctx.moveTo(screenX, screenY);
                } else {
                    ctx.lineTo(screenX, screenY);
                }
            });
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.3})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        
        // Draw intersection dots
        for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += Math.PI / 14) {
            for (let lon = 0; lon < Math.PI * 2; lon += Math.PI / 18) {
                const x = radius * Math.cos(lat) * Math.cos(lon);
                const y = radius * Math.sin(lat);
                const z = radius * Math.cos(lat) * Math.sin(lon);
                const projected = project3D(x, y, z);
                
                if (projected.z > -radius * 0.5) {
                    const screenX = centerX + projected.x;
                    const screenY = centerY + projected.y;
                    const depth = (projected.z + radius) / (radius * 2);
                    const alpha = Math.max(0.2, depth * 0.8);
                    
                    ctx.fillStyle = `rgba(0, 212, 255, ${alpha})`;
                    ctx.beginPath();
                    ctx.arc(screenX, screenY, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
        
        rotY += 0.003;
    }
    
    function animate() {
        drawGlobe();
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ========================================
// SPACESHIP CURSOR
// ========================================

function initSpaceshipCursor() {
    const ship = document.getElementById('spaceshipCursor');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let shipX = mouseX;
    let shipY = mouseY;
    let currentAngle = 0;
    let targetAngle = 0;
    let lastX = shipX;
    let lastY = shipY;
    let frameCount = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    document.addEventListener('mouseenter', () => {
        ship.classList.remove('hidden');
    });
    
    document.addEventListener('mouseleave', () => {
        ship.classList.add('hidden');
    });
    
    function animate() {
        // Lerp position
        shipX += (mouseX - shipX) * 0.1;
        shipY += (mouseY - shipY) * 0.1;
        
        // Calculate movement direction
        const dx = shipX - lastX;
        const dy = shipY - lastY;
        
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
            targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 45;
        }
        
        // Normalize angle difference to -180 to 180
        let angleDiff = targetAngle - currentAngle;
        while (angleDiff > 180) angleDiff -= 360;
        while (angleDiff < -180) angleDiff += 360;
        
        // Lerp angle
        currentAngle += angleDiff * 0.1;
        
        // Update ship position and rotation
        ship.style.left = shipX + 'px';
        ship.style.top = shipY + 'px';
        ship.style.transform = `translate(-50%, -50%) rotate(${currentAngle}deg)`;
        
        // Spawn flame particles every 2 frames when moving
        const speed = Math.sqrt(dx * dx + dy * dy);
        if (speed > 0.5 && frameCount % 2 === 0) {
            spawnFlameParticle(shipX, shipY);
        }
        
        lastX = shipX;
        lastY = shipY;
        frameCount++;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function spawnFlameParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'flame-particle';
    
    const size = Math.random() * 8 + 4;
    const colors = ['#00d4ff', '#7b5cf0', '#ffaa00', '#ff6600'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.background = color;
    particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 500);
}

// ========================================
// NAVBAR SCROLL EFFECT & ACTIVE LINK
// ========================================

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Active link highlighting with IntersectionObserver
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -50% 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        if (section.id) observer.observe(section);
    });
}

// ========================================
// TYPEWRITER EFFECT
// ========================================

function initTypewriter() {
    const element = document.getElementById('typewriterText');
    const phrases = [
        'Mechanical Engineer',
        'AI / ML Developer',
        'CFD Simulation Expert',
        'Python Automation Builder',
        'JARVIS Builder 🤖',
        'SAE Race Car Engineer 🏎️',
        'Innovation-Focused Problem Solver',
        'B.Tech @ IEM Kolkata'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isPaused) {
            setTimeout(type, isDeleting ? 400 : 2000);
            isPaused = false;
            return;
        }
        
        if (isDeleting) {
            element.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                isPaused = true;
            }
        } else {
            element.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentPhrase.length) {
                isDeleting = true;
                isPaused = true;
            }
        }
        
        const speed = isDeleting ? 38 : 88;
        setTimeout(type, speed);
    }
    
    setTimeout(type, 1000);
}

// ========================================
// SCROLL REVEAL
// ========================================

function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(el => observer.observe(el));
}

// ========================================
// STAT COUNTERS
// ========================================

function initStatCounters() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const isDecimal = target % 1 !== 0;
    const duration = 1500;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Cubic ease-out
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = easeProgress * target;
        
        if (isDecimal) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current) + (target >= 5 ? '+' : '');
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// ========================================
// 3D CARD TILT
// ========================================

function initProjectCards() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;
            
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ========================================
// PROJECT MODAL
// ========================================

const projectData = [
    {
        badge: 'Mechanical',
        badgeClass: 'badge-mechanical',
        title: 'Hydraulic Weighing Machine',
        sections: [
            {
                heading: 'Project Overview',
                content: [
                    'Designed an industrial-grade hydraulic weighing machine based on Pascal\'s Law principle',
                    'Converts applied force into measurable pressure for accurate weight measurement',
                    'Scalable design suitable for industrial and commercial applications'
                ]
            },
            {
                heading: 'Design & Engineering',
                content: [
                    'Complete 3D modeling in SolidWorks with detailed component design',
                    'Technical 2D drawings in AutoCAD with precise dimensions and tolerances',
                    'Structural analysis to ensure durability under industrial loads',
                    'Material selection for hydraulic cylinders, pistons, and frame structure'
                ]
            },
            {
                heading: 'Key Learning',
                content: [
                    'Applied Pascal\'s Law: Pressure = Force / Area for weight calculation',
                    'Understood cylinder area ratios for pressure amplification',
                    'Learned tolerance stack-up analysis and manufacturing considerations'
                ]
            }
        ],
        tags: ['SolidWorks', 'AutoCAD', 'Pascal\'s Law', 'Hydraulics', 'Structural Analysis']
    },
    {
        badge: 'CFD/ANSYS',
        badgeClass: 'badge-cfd',
        title: 'Hydrogen Combustion CFD Analysis',
        sections: [
            {
                heading: 'Project Overview',
                content: [
                    'Performed detailed CFD simulation of hydrogen combustion in ANSYS Fluent',
                    'Evaluated H₂ as a zero-carbon alternative fuel for internal combustion engines',
                    'Analyzed thermal and combustion characteristics for clean energy research'
                ]
            },
            {
                heading: 'Simulation Details',
                content: [
                    'Temperature distribution analysis across combustion chamber',
                    'Flame propagation speed and combustion efficiency calculations',
                    'Generated Pressure-Volume (P-V) diagrams for thermodynamic analysis',
                    'Heat transfer coefficient calculations for thermal management',
                    'Combustion efficiency metrics and emission-free validation'
                ]
            },
            {
                heading: 'Key Findings',
                content: [
                    'Higher peak combustion temperatures compared to conventional fuels',
                    'Flame speed 4-7 times faster than gasoline',
                    'Zero CO₂ emissions — only water vapor produced',
                    'Requires engine modifications for optimal performance and safety'
                ]
            }
        ],
        tags: ['ANSYS Fluent', 'CFD', 'Combustion Modeling', 'Thermal Analysis', 'Clean Energy']
    },
    {
        badge: 'Mechanical',
        badgeClass: 'badge-mechanical',
        title: 'Automated Blackboard Cleaning System',
        sections: [
            {
                heading: 'Project Overview',
                content: [
                    'Designed an electromechanical system to automate classroom blackboard cleaning',
                    'Eliminates manual effort and reduces chalk dust exposure',
                    'Cost-effective solution for educational institutions'
                ]
            },
            {
                heading: 'Mechanical Design',
                content: [
                    'Spur gear transmission system for torque amplification',
                    'Calculated gear ratios for optimal cleaning speed and force',
                    'Linear motion mechanism with guide rails for smooth horizontal travel',
                    'Spring-loaded cleaner mount for consistent pressure on blackboard',
                    'Complete CAD model with assembly and exploded views'
                ]
            },
            {
                heading: 'Impact',
                content: [
                    'Reduces chalk dust inhalation for teachers and students',
                    'Scalable design adaptable for whiteboards and industrial cleaning',
                    'Potential applications in hospitals, laboratories, and manufacturing'
                ]
            }
        ],
        tags: ['Gear Transmission', 'Spur Gears', 'Electromechanical Design', 'Automation', 'Torque Analysis']
    },
    {
        badge: 'AI/ML',
        badgeClass: 'badge-ai',
        title: 'Student Interaction Prediction',
        sections: [
            {
                heading: 'Project Overview',
                content: [
                    'Built a machine learning model to predict student engagement levels',
                    'Helps identify at-risk students early for timely intervention',
                    'Uses classroom interaction data, attendance, and assignment completion'
                ]
            },
            {
                heading: 'Technical Approach',
                content: [
                    'Dataset features: attendance rate, assignment scores, participation frequency, quiz performance',
                    'Exploratory Data Analysis (EDA) with correlation heatmaps and distribution plots',
                    'Tested multiple algorithms: Logistic Regression, Decision Trees, Random Forest, SVM',
                    'Selected Random Forest for best accuracy and low false-negative rate',
                    'Feature importance analysis to identify key engagement indicators',
                    'Evaluation metrics: Accuracy, Precision, Recall, F1-Score, Confusion Matrix'
                ]
            },
            {
                heading: 'Results',
                content: [
                    'Achieved high accuracy in predicting student engagement levels',
                    'Low false-negative rate ensures at-risk students are not missed',
                    'Built complete end-to-end ML pipeline from data preprocessing to model deployment'
                ]
            }
        ],
        tags: ['Python', 'Scikit-learn', 'Machine Learning', 'EDA', 'Classification', 'Education Tech']
    },
    {
        badge: 'AI/ML',
        badgeClass: 'badge-ai',
        title: 'Agriculture Prediction Model',
        sections: [
            {
                heading: 'Project Overview',
                content: [
                    'Developed a predictive model for crop yield forecasting using environmental data',
                    'Aligned with Sustainable Development Goals (SDG 2: Zero Hunger)',
                    'Helps farmers make data-driven decisions for crop planning'
                ]
            },
            {
                heading: 'Data & Modeling',
                content: [
                    'Dataset features: soil pH, rainfall, temperature, humidity, nitrogen/phosphorus/potassium levels',
                    'SQL queries for data extraction and aggregation',
                    'Implemented both regression (yield prediction) and classification (crop recommendation)',
                    'Neural Network model with multiple hidden layers for complex pattern recognition',
                    'Data visualizations: scatter plots, bar charts, correlation matrices'
                ]
            },
            {
                heading: 'Real-World Application',
                content: [
                    'Can be integrated into mobile apps for farmers in rural areas',
                    'Supports government policy planning for agriculture',
                    'Reduces crop failure risk and improves economic outcomes for farmers'
                ]
            }
        ],
        tags: ['Python', 'Predictive Modeling', 'Neural Networks', 'SQL', 'Data Visualization', 'AgriTech']
    },
    {
        badge: 'Python/AI',
        badgeClass: 'badge-python',
        title: 'Jarvis-style AI Desktop Assistant',
        sections: [
            {
                heading: 'Project Overview',
                content: [
                    'Building a JARVIS-inspired voice-controlled AI desktop assistant',
                    'Iterative development with new features added regularly',
                    'Combines speech recognition, APIs, and system automation'
                ]
            },
            {
                heading: 'Features Built',
                content: [
                    'Speech recognition using Python SpeechRecognition library',
                    'Text-to-Speech (TTS) for voice responses',
                    'Weather API integration for real-time weather updates',
                    'Web search capabilities (Google, YouTube, Wikipedia)',
                    'File system navigation and management',
                    'System commands: shutdown, restart, volume control',
                    'Time, date, and calendar reminders',
                    'Custom voice triggers and command aliases'
                ]
            },
            {
                heading: 'Upcoming Features',
                content: [
                    'FastAPI backend for remote control via web interface',
                    'GPT integration for natural language conversations',
                    'Gmail API for reading and sending emails',
                    'Google Calendar integration for event management',
                    'Face recognition for personalized greetings',
                    'Dashboard GUI with real-time system stats'
                ]
            }
        ],
        tags: ['Python', 'Speech Recognition', 'FastAPI', 'API Integration', 'Desktop Automation', 'AI']
    }
];

function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const modalBox = document.getElementById('modalBox');
    const modalContent = document.getElementById('modalContent');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectIndex = parseInt(card.getAttribute('data-project'));
            openModal(projectIndex);
        });
    });
    
    function openModal(index) {
        const project = projectData[index];
        
        let html = `
            <div class="project-badge ${project.badgeClass}">${project.badge}</div>
            <h2>${project.title}</h2>
            <div class="modal-divider"></div>
        `;
        
        project.sections.forEach(section => {
            html += `<h4>${section.heading}</h4><ul>`;
            section.content.forEach(item => {
                html += `<li>${item}</li>`;
            });
            html += `</ul>`;
        });
        
        html += `<div style="margin-top: 2rem; display: flex; flex-wrap: wrap; gap: 0.5rem;">`;
        project.tags.forEach(tag => {
            html += `<span class="tag">${tag}</span>`;
        });
        html += `</div>`;
        
        modalContent.innerHTML = html;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// ========================================
// GLOBE TRANSITION SECTION
// ========================================

function initGlobeTransition() {
    const stage = document.getElementById('globeStage');
    const canvas = document.getElementById('fgGlobe');
    const overlay = document.getElementById('globeOverlay');
    const globeText = document.getElementById('globeText');
    const equator = document.getElementById('globeEquator');
    
    if (!stage || !canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Set fixed positioning via inline CSS (only once)
    function setupFixedPositioning() {
        canvas.style.cssText = `position:fixed; top:0; left:0; width:${window.innerWidth}px; height:${window.innerHeight}px; pointer-events:none; z-index:50;`;
        overlay.style.cssText = `position:fixed; top:0; left:0; width:${window.innerWidth}px; height:${window.innerHeight}px; pointer-events:none; z-index:49;`;
        globeText.style.cssText = `position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width:90%; max-width:800px; z-index:51;`;
        equator.style.cssText = `position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); pointer-events:none; z-index:51;`;
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    setupFixedPositioning();
    
    window.addEventListener('resize', () => {
        setupFixedPositioning();
    });
    
    let rotY = 0;
    const perspective = 900;
    const tiltX = 0.28;
    
    function project3D(x, y, z) {
        const rotatedY = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const rotatedZ = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        
        const finalX = x * Math.cos(rotY) - rotatedZ * Math.sin(rotY);
        const finalZ = x * Math.sin(rotY) + rotatedZ * Math.cos(rotY);
        
        const scale = perspective / (perspective + finalZ);
        return {
            x: finalX * scale,
            y: rotatedY * scale,
            z: finalZ,
            scale: scale
        };
    }
    
    function drawForegroundGlobe(radius, alpha) {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (alpha <= 0) return;
        
        // Outer glow
        const glowGradient = ctx.createRadialGradient(
            centerX, centerY, radius * 0.8,
            centerX, centerY, radius * 1.3
        );
        glowGradient.addColorStop(0, `rgba(0, 212, 255, ${0.15 * alpha})`);
        glowGradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
        ctx.fillStyle = glowGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw latitude rings
        for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += Math.PI / 14) {
            const points = [];
            for (let lon = 0; lon <= Math.PI * 2; lon += Math.PI / 36) {
                const x = radius * Math.cos(lat) * Math.cos(lon);
                const y = radius * Math.sin(lat);
                const z = radius * Math.cos(lat) * Math.sin(lon);
                const projected = project3D(x, y, z);
                points.push(projected);
            }
            
            ctx.beginPath();
            points.forEach((p, i) => {
                const screenX = centerX + p.x;
                const screenY = centerY + p.y;
                if (i === 0) {
                    ctx.moveTo(screenX, screenY);
                } else {
                    ctx.lineTo(screenX, screenY);
                }
            });
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.6 * alpha})`;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        // Draw longitude arcs
        for (let lon = 0; lon < Math.PI * 2; lon += Math.PI / 18) {
            const points = [];
            for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += Math.PI / 36) {
                const x = radius * Math.cos(lat) * Math.cos(lon);
                const y = radius * Math.sin(lat);
                const z = radius * Math.cos(lat) * Math.sin(lon);
                const projected = project3D(x, y, z);
                points.push(projected);
            }
            
            ctx.beginPath();
            points.forEach((p, i) => {
                const screenX = centerX + p.x;
                const screenY = centerY + p.y;
                if (i === 0) {
                    ctx.moveTo(screenX, screenY);
                } else {
                    ctx.lineTo(screenX, screenY);
                }
            });
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.6 * alpha})`;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        // Draw intersection dots
        for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += Math.PI / 14) {
            for (let lon = 0; lon < Math.PI * 2; lon += Math.PI / 18) {
                const x = radius * Math.cos(lat) * Math.cos(lon);
                const y = radius * Math.sin(lat);
                const z = radius * Math.cos(lat) * Math.sin(lon);
                const projected = project3D(x, y, z);
                
                if (projected.z > -radius * 0.5) {
                    const screenX = centerX + projected.x;
                    const screenY = centerY + projected.y;
                    const depth = (projected.z + radius) / (radius * 2);
                    const dotAlpha = Math.max(0.3, depth * 0.9) * alpha;
                    
                    ctx.fillStyle = `rgba(0, 212, 255, ${dotAlpha})`;
                    ctx.beginPath();
                    ctx.arc(screenX, screenY, 3, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
        
        rotY += 0.007;
    }
    
    function clamp(val, min = 0, max = 1) {
        return Math.max(min, Math.min(max, val));
    }
    
    function easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }
    
    function updateGlobeTransition() {
        const rect = stage.getBoundingClientRect();
        const scrolled = -rect.top;
        const stageHeight = stage.offsetHeight - window.innerHeight;
        const progress = clamp(scrolled / stageHeight);
        
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const minDim = Math.min(vw, vh);
        
        let radius, alpha, overlayOpacity, textVisible, equatorVisible;
        
        if (progress <= 0.25) {
            // Phase 1: Rise
            const t = easeInOutQuad(progress / 0.25);
            radius = minDim * (0.07 + t * 0.23);
            alpha = t;
            overlayOpacity = t * 0.25;
            textVisible = false;
            equatorVisible = false;
        } else if (progress <= 0.52) {
            // Phase 2: Expand
            const t = easeInOutQuad((progress - 0.25) / 0.27);
            const maxRadius = Math.hypot(vw, vh) / 2 + 20;
            radius = minDim * 0.30 + t * (maxRadius - minDim * 0.30);
            alpha = 1;
            overlayOpacity = 0.25 + t * 0.65;
            textVisible = false;
            equatorVisible = false;
        } else if (progress <= 0.74) {
            // Phase 3: Hold + Text
            radius = Math.hypot(vw, vh) / 2 + 20;
            alpha = 1;
            overlayOpacity = 0.9;
            textVisible = true;
            equatorVisible = true;
        } else {
            // Phase 4: Collapse
            const t = easeInOutQuad((progress - 0.74) / 0.26);
            radius = Math.hypot(vw, vh) / 2 + 20 - t * (Math.hypot(vw, vh) / 2 + 10);
            alpha = 1 - t;
            overlayOpacity = 0.9 - t * 0.9;
            textVisible = false;
            equatorVisible = true;
            equator.style.width = radius * 2 * (1 - t * 0.5) + 'px';
            equator.style.height = radius * 2 * (1 - t * 0.5) + 'px';
        }
        
        overlay.style.opacity = overlayOpacity;
        
        if (textVisible) {
            globeText.classList.add('globe-text-visible');
        } else {
            globeText.classList.remove('globe-text-visible');
        }
        
        if (equatorVisible) {
            equator.style.opacity = '0.6';
            equator.style.width = radius * 2 + 'px';
            equator.style.height = radius * 2 + 'px';
        } else {
            equator.style.opacity = '0';
        }
        
        drawForegroundGlobe(radius, alpha);
    }
    
    function animate() {
        updateGlobeTransition();
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ========================================
// CONVERSATION STARTER CHIPS
// ========================================

function initConversationStarters() {
    const chips = document.querySelectorAll('.chip');
    const textarea = document.getElementById('emailBody');
    const sendBtn = document.getElementById('sendEmailBtn');
    
    const templates = {
        internship: `Hi Uday,

I came across your portfolio and I'm impressed by your blend of mechanical engineering expertise and AI/ML skills. We have an internship opportunity that could be a great fit for your profile.

Would you be available for a brief conversation this week?

Best regards`,
        
        mechanical: `Hello Uday,

Your work on hydraulic systems, CFD simulations, and CAD design caught my attention. We're looking for someone with strong core mechanical engineering skills for an upcoming project.

I'd love to discuss this opportunity with you.

Looking forward to connecting!`,
        
        ai: `Hi Uday,

Your AI/ML projects — especially the agriculture prediction model and student interaction system — demonstrate impressive technical depth. We're currently building an AI-focused team and think you'd be a valuable addition.

Are you open to exploring this further?

Thanks!`,
        
        automotive: `Hello Uday,

I noticed your involvement with SUPRA SAE and your CFD work. We're working on automotive engineering projects and could use someone with your skillset.

Would you be interested in a discussion?

Best,`,
        
        collab: `Hi Uday,

I'm working on a project that combines mechanical design and intelligent systems — exactly your area of expertise! I'd love to collaborate with you on this.

Let me know if you're interested!

Cheers,`,
        
        network: `Hello Uday,

I'm impressed by your journey from mechanical engineering to AI/ML. I'd love to connect and exchange ideas about engineering, innovation, and technology.

Looking forward to networking with you!

Best regards,`
    };
    
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            const template = chip.getAttribute('data-template');
            textarea.value = templates[template];
            textarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            chips.forEach(c => c.classList.remove('selected'));
            chip.classList.add('selected');
            
            updateEmailButton();
        });
    });
    
    textarea.addEventListener('input', updateEmailButton);
    
    function updateEmailButton() {
        const subject = encodeURIComponent('Portfolio Inquiry — Uday Guha');
        const body = encodeURIComponent(textarea.value);
        sendBtn.href = `mailto:udayguha235@gmail.com?subject=${subject}&body=${body}`;
    }
}

// ========================================
// PEEKING CAT
// ========================================

function initPeekingCat() {
    const cat = document.getElementById('peekingCat');
    const bubble = document.getElementById('catBubble');
    
    const messages = [
        'Psst... hire this guy! 😸',
        'Still reading? Just hire him! 🐱',
        'He\'s building JARVIS! 🤖',
        '8.9 CGPA? Impressive hooman 🐾',
        'South Eastern Railways internship? Fancy! 🚂',
        'SUPRA SAE? He builds race cars! 🏎️',
        'Don\'t scroll too fast! 😾',
        '*peeks* Hello there! 👀',
        'CFD simulations?? Nerd alert 🤓 (cute tho)',
        'IEM Kolkata\'s finest! 🎓',
        'AI + Mechanical? Mind = blown 🧠',
        'Click me for more messages! 😼'
    ];
    
    let currentIndex = 0;
    let isVisible = false;
    
    function showCat() {
        bubble.textContent = messages[currentIndex];
        cat.classList.add('visible');
        isVisible = true;
        
        setTimeout(() => {
            cat.classList.remove('visible');
            isVisible = false;
        }, 4500);
        
        currentIndex = (currentIndex + 1) % messages.length;
    }
    
    // First appearance after page loads
    setTimeout(showCat, 2200);
    
    // Repeat every 15 seconds
    setInterval(() => {
        if (!isVisible) showCat();
    }, 15000);
    
    // Click to cycle message
    cat.addEventListener('click', () => {
        if (isVisible) {
            bubble.textContent = messages[currentIndex];
            currentIndex = (currentIndex + 1) % messages.length;
        } else {
            showCat();
        }
    });
}

// ========================================
// SMOOTH SCROLL
// ========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 70;
                const targetPosition = target.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// MOBILE MENU
// ========================================

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}