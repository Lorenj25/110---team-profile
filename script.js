// Team Members Data
const teamMembers = [
    {
        id: 1,
        name: "Tyron Reid Brasileno",
        role: "Project Manager",
        desc: "Experienced project manager with 8+ years in leading cross-functional teams to deliver successful projects.",
        img: "tyron.jpg",
        badge: "Lead",
        socials: [
            { type: "linkedin", url: "https://linkedin.com/in/tyron" },
            { type: "twitter", url: "https://twitter.com/tyron" }
        ],
        portfolio: "https://aquaduskplant.github.io/My-Portfolio/"
    },
    {
        id: 2,
        name: "Ibhan Calubag",
        role: "Senior Developer",
        desc: "Full-stack developer specializing in modern web technologies and scalable architecture solutions.",
        img: "ibhan.jpg",
        socials: [
            { type: "github", url: "https://github.com/ibhancalubag" },
            { type: "linkedin", url: "https://linkedin.com/in/ibhan" }
        ],
        portfolio: "https://ibhancalubag.github.io/CALUBAG-IBHAN_PORTFOLIO/?fbclid=IwY2xjawNMt6dleHRuA2FlbQIxMQABHrn0pwgyDUnYY6xULTbKJbOftWdw6mr98y7p-1bTGxyAv3xUpHJdeqXxxw5k_aem_uQBn-Z-pLB78nrb275Vzlg#home"
    },
    {
        id: 3,
        name: "Loren Joe Alysa Buslon",
        role: "UX/UI Designer",
        desc: "Creative designer passionate about creating intuitive user experiences and beautiful interfaces.",
        img: "loren.jpg",
        socials: [
            { type: "behance", url: "https://behance.net/lorenjoe" },
            { type: "dribbble", url: "https://dribbble.com/lorenjoe" }
        ],
        portfolio: "file:///C:/Users/Loren/Desktop/IT%20110/myportfolio/index.html#contact"
    },
    {
        id: 4,
        name: "Owen Soreño",
        role: "Data Analyst",
        desc: "Data-driven analyst with expertise in statistical modeling and business intelligence solutions.",
        img: "owen.jpg",
        socials: [
            { type: "linkedin", url: "https://linkedin.com/in/owen" }
        ],
        portfolio: "https://owen-portfolio-eight.vercel.app/"
    }
];

// Render Team Cards
const teamGrid = document.getElementById("team-grid");

teamMembers.forEach(member => {
    teamGrid.innerHTML += `
        <div class="bg-gray-800 rounded-xl shadow-lg overflow-hidden 
                    transform transition duration-300 hover:scale-105 hover:-translate-y-2 
                    hover:shadow-2xl flex flex-col h-full">
            
            <!-- Image -->
            <div class="relative">
                <img src="${member.img}" alt="${member.name}" 
                     class="w-full h-64 object-cover opacity-90" loading="lazy">
                ${member.badge ? `<div class="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-sm shadow-md">
                    <i class="fas fa-crown mr-1"></i> ${member.badge}
                </div>` : ""}
            </div>

            <!-- Card Content -->
            <div class="p-6 flex flex-col flex-grow text-gray-200">
                <div class="flex-grow">
                    <h3 class="text-xl font-semibold text-white mb-1">${member.name}</h3>
                    <p class="text-gray-400 font-medium mb-3">${member.role}</p>
                    <p class="text-gray-300 mb-6">${member.desc}</p>
                </div>

                <!-- Buttons -->
                <div class="flex flex-col space-y-3 mb-4">
                    <button onclick="viewPortfolio(${member.id})" 
                        class="bg-black hover:bg-gray-900 text-white py-2 px-4 rounded-lg 
                               transition-colors flex items-center justify-center shadow-md">
                        <i class="fas fa-briefcase mr-2"></i> View Portfolio
                    </button>

                    <button onclick="showContact(${member.id})" 
                        class="bg-gray-700 text-white hover:bg-gray-600 py-2 px-4 rounded-lg 
                               transition-colors flex items-center justify-center shadow-md">
                        <i class="fas fa-envelope mr-2"></i> Contact Info
                    </button>
                </div>

                <!-- Socials -->
                <div class="flex justify-center space-x-3 pt-2 border-t border-gray-700">
                    ${member.socials.map(s => `
                        <a href="${s.url}" target="_blank" 
                           class="text-gray-400 hover:text-yellow-400 transition-colors">
                            <i class="fab fa-${s.type} text-lg"></i>
                        </a>
                    `).join("")}
                </div>
            </div>
        </div>
    `;
});

// Button Functions
function viewPortfolio(id) {
    const member = teamMembers.find(m => m.id === id);
    if (member && member.portfolio) {
        window.open(member.portfolio, "_blank"); 
    } else {
        alert("Portfolio not available for this member.");
    }
}

function showContact(id) {
    const member = teamMembers.find(m => m.id === id);
    if (member && member.socials.length > 0) {
        window.open(member.socials[0].url, "_blank");
    } else {
        alert("No contact info available.");
    }
}
