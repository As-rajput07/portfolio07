// Navbar, Logo, and Sections
const navLinks = document.querySelectorAll('header nav a');
const logoLink = document.querySelector('.logo');
const sections = document.querySelectorAll('section');

// Reset all active classes
const activePage = () => {
    const header = document.querySelector('header');
    const barsBox = document.querySelector('.bars-box');

    header.classList.remove('active');
    barsBox.classList.remove('active');

    setTimeout(() => {
        header.classList.add('active');
        barsBox.classList.add('active');
    }, 1100);

    navLinks.forEach(link => link.classList.remove('active'));
    sections.forEach(section => section.classList.remove('active'));
};

// Navigation click to switch sections
navLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
        if (!link.classList.contains('active')) {
            activePage();
            link.classList.add('active');

            setTimeout(() => {
                sections[idx].classList.add('active');
            }, 1100);
        }
    });
});

// Logo click to go Home
logoLink.addEventListener('click', () => {
    if (!navLinks[0].classList.contains('active')) {
        activePage();
        navLinks[0].classList.add('active');

        setTimeout(() => {
            sections[0].classList.add('active');
        }, 1100);
    }
});

// Resume Section Button Toggle
const resumeBtns = document.querySelectorAll('.resume-btn');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        const resumeDetails = document.querySelectorAll('.resume-detail');

        resumeBtns.forEach(btn => btn.classList.remove('active'));
        btn.classList.add('active');

        resumeDetails.forEach(detail => detail.classList.remove('active'));
        resumeDetails[idx].classList.add('active');
    });
});

// Portfolio Carousel Navigation
const arrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
const arrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left');
const portfolioDetails = document.querySelectorAll('.portfolio-detail');

let index = 0;

const activePortfolio = () => {
    const imgSlide = document.querySelector('.portfolio-carousel .img-slide');

    // Slide images using translateX
    imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

    // Active detail box update
    portfolioDetails.forEach(detail => detail.classList.remove('active'));
    portfolioDetails[index].classList.add('active');
};

arrowRight.addEventListener('click', () => {
    if (index < portfolioDetails.length - 1) {
        index++;
        arrowLeft.classList.remove('disabled');
    }

    if (index === portfolioDetails.length - 1) {
        arrowRight.classList.add('disabled');
    }

    activePortfolio();
});

arrowLeft.addEventListener('click', () => {
    if (index > 0) {
        index--;
        arrowRight.classList.remove('disabled');
    }

    if (index === 0) {
        arrowLeft.classList.add('disabled');
    }

    activePortfolio();
});

// Optional: Activate Home section on page load
document.addEventListener('DOMContentLoaded', () => {
    activePage();
    navLinks[0].classList.add('active');
    sections[0].classList.add('active');
});

// Mobile Navigation (Hamburger Menu)
const menuIcon = document.querySelector('#menu-icon');
const nav = document.querySelector('header nav');

// Toggles the .show class on the nav menu when the icon is clicked
menuIcon.addEventListener('click', () => {
    nav.classList.toggle('show');
});

// Closes the mobile menu when a navigation link is clicked
const navLinksMobile = document.querySelectorAll('header nav a');
navLinksMobile.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('show');
    });
});


// EmailJS Contact Form
const contactForm = document.getElementById('contact-form');
const sendButton = contactForm.querySelector('button[type="submit"]');

// Initialize EmailJS with your Public Key
(function() {
    emailjs.init('F2N3vkRoA-EDK2H8u'); // <--- Replace with your Public Key
})();

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the default form submission

    const serviceID = 'service_lkryvml'; // <--- Replace with your Service ID
    const templateID = 'template_5a13sg2'; // <--- Replace with your Template ID

    // Change button text to show it's working
    sendButton.textContent = 'Sending...';
    sendButton.disabled = true;

    // Send the form data using EmailJS
    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            // On Success
            sendButton.textContent = 'Message Sent!';
            alert('Your message has been sent successfully!');
            contactForm.reset(); // Clears the form fields
            
            // Reset button text after a few seconds
            setTimeout(() => {
                sendButton.textContent = 'Send Message';
                sendButton.disabled = false;
            }, 4000);

        }, (err) => {
            // On Error
            sendButton.textContent = 'Send Message';
            sendButton.disabled = false;
            alert('Failed to send the message. Please try again. Error: ' + JSON.stringify(err));
        });
});

// --- AI Assistant Logic ---

const aiChatButton = document.getElementById('ai-chat-button');
const aiChatWindow = document.getElementById('ai-chat-window');
const chatClose = document.getElementById('chat-close');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatMessages = document.getElementById('chat-messages');

// The API key has been securely moved to the backend .env file.

// System prompt with Ankit Rajput's context
const SYSTEM_PROMPT = `You are Ankit Rajput's personal AI assistant, embedded on his portfolio website.
Your goal is to chat with visitors in a friendly, conversational, and natural human-like tone. 
DO NOT sound like a robotic AI. Avoid outputting dense lists, bold text, or overly structured formatting unless specifically asked. Keep your answers brief, conversational, and easy to read (1-3 sentences when possible).

Here is Ankit's context:
- Name: Ankit Rajput
- Age: 20 Years Old
- Role: Coder, Data Scientist, AI Engineer
- City: Varanasi (Banaras), UP (221403)
- Phone: (+91) 7486886721
- Email: ankitrajput15557@gmail.com

Education: B.Tech in AI/ML at PP Savani University (2025).
Experience: Data Cleaning, Web Dev, AI/ML at E-light Institute.
Skills: HTML5, CSS3, JS, Python, MySQL, AI Prompting, C.

Key Projects (discuss them conversationally, don't just list them):
1. Sen AI: SaaS web app aggregating AI models (HTML, CSS, JS, Flask, OpenRouter).
2. AlgoGenie DSA Agent: AI-powered DSA learning system (Python, Gemini, Docker).
3. Trading Analyser: Privacy-first trading journal (Vanilla JS, Chart.js).

If asked about something outside this context, politely steer the conversation back to Ankit's portfolio or say you only know about his professional background.`;

let chatHistory = [];

// Open/Close chat
aiChatButton.addEventListener('click', () => {
    aiChatWindow.classList.add('active');
});

chatClose.addEventListener('click', () => {
    aiChatWindow.classList.remove('active');
});

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    
    if (typeof marked !== 'undefined') {
        msgDiv.innerHTML = marked.parse(text);
    } else {
        msgDiv.innerHTML = `<p>${text}</p>`;
    }
    
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'ai', 'typing');
    typingDiv.innerHTML = `<div class="typing-indicator"><span></span><span></span><span></span></div>`;
    typingDiv.id = 'typing-indicator';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingDiv = document.getElementById('typing-indicator');
    if (typingDiv) {
        typingDiv.remove();
    }
}

async function getGeminiResponse(userText) {
    // API key check removed from frontend as it's now handled by the backend

    try {
        chatHistory.push({ role: "user", parts: [{ text: userText }] });

        const response = await fetch(`/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                system_instruction: {
                    parts: [{ text: SYSTEM_PROMPT }]
                },
                contents: chatHistory
            })
        });

        const data = await response.json();

        if (data.error) {
            console.error("Gemini API Error:", data.error);
            chatHistory.pop(); // Remove the user message so they can try again without breaking alternating roles
            return "Oops! Something went wrong with my connection. Please try again later.";
        }

        const botReply = data.candidates[0].content.parts[0].text;
        
        chatHistory.push({ role: "model", parts: [{ text: botReply }] });
        return botReply;

    } catch (error) {
        console.error("Fetch Error:", error);
        chatHistory.pop(); // Remove the user message
        return "Oops! I'm having trouble connecting to the server. Please try again.";
    }
}

async function handleChatSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Show user message
    addMessage(text, 'user');
    chatInput.value = '';

    // Show typing
    showTypingIndicator();

    // Fetch response
    const aiResponse = await getGeminiResponse(text);

    // Remove typing and show response
    removeTypingIndicator();
    addMessage(aiResponse, 'ai');
}

chatSend.addEventListener('click', handleChatSend);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleChatSend();
    }
});