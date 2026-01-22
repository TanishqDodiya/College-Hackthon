// Enhanced SIT FAQ Dataset with better keywords
const sitFAQData = [
    {
        keywords: ["timing", "college time", "working hours", "schedule", "hours", "open", "close"],
        answer: "🕘 SIT college timings are from 9:00 AM to 5:00 PM, Monday to Friday, Symbiosis Institute of Technology, Nagpur."
    },
    {
        keywords: ["office", "admin office", "administrative", "admin timing"],
        answer: "🏢 Administrative office is open from 10:00 AM to 4:30 PM on weekdays at SIT Nagpur."
    },
    {
        keywords: ["contact", "phone", "call", "number", "telephone"],
        answer: "📞 You can contact SIT Nagpur at +91-712-6693200 for any queries or information."
    },
    {
        keywords: ["email", "mail", "contact email", "official email"],
        answer: "📧 Official email: sitnagpur@symlaw.ac.in"
    },
    {
        keywords: ["address", "location", "where", "campus", "directions", "nagpur"],
        answer: "📍 SIT is located at Gram Wathoda, Nagpur, Maharashtra 441108. The campus is easily accessible from Nagpur city."
    },
    {
        keywords: ["library", "books", "study", "library timing", "library hours"],
        answer: "📚 The central library at SIT Nagpur is open from 9:00 AM to 8:00 PM with extensive collection of books, journals, and digital resources."
    },
    {
        keywords: ["online", "offline", "classes", "mode", "teaching mode"],
        answer: "💻 Classes at SIT Nagpur are conducted in offline mode with some blended learning components and online resources available."
    },
    {
        keywords: ["holiday", "vacation", "break", "calendar", "academic calendar"],
        answer: "📅 SIT Nagpur follows the Symbiosis University holiday calendar. Academic calendar is available on the official website."
    },
    {
        keywords: ["website", "site", "web", "official site", "portal"],
        answer: "🌐 Visit the official website: https://www.sitnagpur.edu.in for detailed information and updates."
    },
    {
        keywords: ["faculty", "teachers", "professors", "staff"],
        answer: "👨‍🏫 SIT Nagpur has experienced faculty members with industry expertise and strong academic backgrounds across all departments."
    },
    {
        keywords: ["labs", "laboratory", "computer lab", "practical"],
        answer: "🔬 SIT Nagpur provides well-equipped laboratories for all engineering branches with latest equipment and software."
    },
    {
        keywords: ["sports", "games", "recreation", "activities"],
        answer: "⚽ SIT Nagpur offers various sports facilities including cricket, football, basketball, badminton, and indoor games."
    },
    {
        keywords: ["transport", "bus", "shuttle", "commute"],
        answer: "🚌 SIT Nagpur provides bus transportation facility from various parts of Nagpur city for student convenience."
    },
    {
        keywords: ["canteen", "food", "mess", "cafeteria", "dining"],
        answer: "🍽️ SIT Nagpur has a well-maintained canteen and mess facility serving variety of vegetarian and non-vegetarian food."
    },
    {
        keywords: ["wifi", "internet", "network", "connectivity"],
        answer: "📶 SIT Nagpur campus is equipped with high-speed Wi-Fi connectivity available throughout the campus for students and faculty."
    }
];

// Contextual memory for follow-up questions
let lastTopic = "";
let conversationContext = {};

// Enhanced bot response with contextual memory
function getBotResponse(userInput) {
    const input = userInput.toLowerCase().trim();
    
    // Check for greetings
    if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
        lastTopic = "greeting";
        return "👋 Hello! I'm here to help you with SIT Nagpur related queries. Ask me about timings, fees, courses, admissions, or anything else about the college!";
    }
    
    // Check for thanks
    if (input.includes("thank") || input.includes("thanks")) {
        return "😊 You're welcome! Feel free to ask if you have any more questions about SIT Nagpur.";
    }
    
    // Check for goodbye
    if (input.includes("bye") || input.includes("goodbye")) {
        lastTopic = "";
        return "👋 Goodbye! Have a great day and best of luck with your SIT Nagpur journey!";
    }
    
    // ===== ENHANCED ELIGIBILITY WITH CONTEXT =====
    if (input.includes("criteria") || 
        input.includes("eligibility") || 
        input.includes("cse eligibility") ||
        input.includes("minimum marks") ||
        input.includes("cutoff") ||
        input.includes("qualification")) {
        lastTopic = "eligibility";
        return "📋 For B.Tech CSE at SIT Nagpur, candidates must have passed 10+2 with Physics and Mathematics with at least 50% marks.";
    }
    
    // Follow-up: Boards or percentage clarification
    if ((input.includes("boards") || 
         input.includes("12th") || 
         input.includes("percentage") ||
         input.includes("which marks") ||
         input.includes("what marks")) && 
        lastTopic === "eligibility") {
        return "✅ Yes, the minimum 50% criteria is based on your Class 12th board examination marks (CBSE/ICSE/State boards).";
    }
    
    // ===== ENHANCED FEES WITH CONTEXT =====
    if (input.includes("fees") || input.includes("fee structure") || input.includes("cost") || input.includes("tuition")) {
        lastTopic = "fees";
        return "💰 The annual fee for B.Tech programs at SIT Nagpur is approximately ₹3.1 Lakhs per year.";
    }
    
    // Follow-up: Fee details
    if ((input.includes("total") || 
         input.includes("4 years") || 
         input.includes("complete") ||
         input.includes("entire course")) && 
        lastTopic === "fees") {
        return "📊 For the complete 4-year B.Tech program, the total fees would be approximately ₹12.4 Lakhs. This may vary slightly each year.";
    }
    
    // ===== ENHANCED ADMISSION WITH CONTEXT =====
    if (input.includes("admission") || 
        input.includes("apply") || 
        input.includes("application") || 
        input.includes("entrance") || 
        input.includes("siteee") || 
        input.includes("jee")) {
        lastTopic = "admission";
        return "📝 Admissions to SIT Nagpur are conducted through SITEEE (SIT Entrance Exam) and JEE Main based counselling process.";
    }
    
    // Follow-up: Admission process details
    if ((input.includes("process") || 
         input.includes("how to") || 
         input.includes("steps") ||
         input.includes("procedure")) && 
        lastTopic === "admission") {
        return "📋 Admission Process: 1) Apply online 2) Appear for SITEEE or use JEE Main scores 3) Attend counselling 4) Document verification 5) Fee payment & admission confirmation.";
    }
    
    // ===== ENHANCED COURSES WITH CONTEXT =====
    if (input.includes("courses") || 
        input.includes("branches") || 
        input.includes("programs") || 
        input.includes("streams")) {
        lastTopic = "courses";
        return "🎓 SIT Nagpur offers B.Tech programs in Computer Science & Engineering, Mechanical Engineering, Civil Engineering, Electronics & Telecommunication, and AI & Data Science.";
    }
    
    // Follow-up: Course details
    if ((input.includes("cse") || 
         input.includes("computer science") || 
         input.includes("cs")) && 
        lastTopic === "courses") {
        return "💻 B.Tech CSE at SIT Nagpur covers programming, algorithms, databases, AI/ML, web development, and software engineering with excellent placement opportunities.";
    }
    
    // ===== ENHANCED HOSTEL WITH CONTEXT =====
    if (input.includes("hostel") || input.includes("accommodation") || input.includes("residence")) {
        lastTopic = "hostel";
        return "🏠 Yes, SIT Nagpur provides separate hostel facilities for boys and girls with modern amenities and mess facilities.";
    }
    
    // Follow-up: Hostel details
    if ((input.includes("facilities") || 
         input.includes("amenities") || 
         input.includes("rooms") ||
         input.includes("mess")) && 
        lastTopic === "hostel") {
        return "🏨 Hostel facilities include: AC/Non-AC rooms, Wi-Fi, mess with variety of food, common areas, laundry, security, and recreational facilities.";
    }
    
    // ===== ENHANCED PLACEMENT WITH CONTEXT =====
    if (input.includes("placement") || input.includes("job") || input.includes("career") || input.includes("companies")) {
        lastTopic = "placement";
        return "💼 SIT Nagpur provides excellent placement support with top companies like TCS, Infosys, Accenture, Wipro, and many startups visiting the campus.";
    }
    
    // Follow-up: Placement statistics
    if ((input.includes("percentage") || 
         input.includes("average") || 
         input.includes("package") ||
         input.includes("salary")) && 
        lastTopic === "placement") {
        return "📈 SIT Nagpur maintains good placement records with average packages ranging from ₹4-8 LPA, with highest packages going up to ₹15+ LPA for top performers.";
    }
    
    // Search through remaining FAQ data
    for (let faq of sitFAQData) {
        for (let keyword of faq.keywords) {
            if (input.includes(keyword)) {
                lastTopic = "general";
                return faq.answer;
            }
        }
    }
    
    // Enhanced fallback response (more natural)
    const fallbackResponses = [
        "I might need a little more clarity 😊 Are you asking about admissions, fees, eligibility, or courses at SIT Nagpur?",
        "Could you be more specific? I can help with SIT Nagpur information like timings, placements, hostel facilities, or contact details.",
        "I'm here to help with SIT Nagpur queries! Try asking about courses, admission process, fees, or campus facilities.",
    ];
    
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
}

// Add message to chat
function addMessage(message, isUser = false) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    messageDiv.className = isUser ? 'user-message' : 'bot-message';
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = message;
    
    messageDiv.appendChild(messageContent);
    chatBox.appendChild(messageDiv);
    
    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const chatBox = document.getElementById('chat-box');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'bot-message';
    typingDiv.id = 'typing-indicator';
    
    const typingContent = document.createElement('div');
    typingContent.className = 'typing-indicator';
    typingContent.innerHTML = `
        <div class="typing-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    
    typingDiv.appendChild(typingContent);
    chatBox.appendChild(typingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Send message function
function sendMessage() {
    const userInput = document.getElementById('user-input');
    const message = userInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, true);
    
    // Clear input
    userInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate bot thinking time
    setTimeout(() => {
        removeTypingIndicator();
        const botResponse = getBotResponse(message);
        addMessage(botResponse, false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
}

// Quick question function
function askQuickQuestion(topic) {
    const userInput = document.getElementById('user-input');
    userInput.value = topic;
    sendMessage();
}

// Enter key support
document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Focus on input when page loads
window.addEventListener('load', function() {
    document.getElementById('user-input').focus();
});