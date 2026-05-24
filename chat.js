import { DB } from './database.js';
import { Auth } from './auth.js';

let activeChannelUserId = null;

export const Chat = {
    init: () => {
        Chat.renderChannels();
        Chat.bindEvents();
    },
    
    renderChannels: () => {
        const channelsTray = document.getElementById("chat-channels");
        const users = DB.getUsers();
        const currentUser = Auth.getCurrentUser();
        
        // Filter out authenticated user record node
        const chatPartners = users.filter(u => u.id !== currentUser.id);
        
        channelsTray.innerHTML = chatPartners.map(user => {
            return `
                <button class="channel-row" data-user-id="${user.id}">
                    <img src="${user.avatar}" alt="Avatar" class="user-avatar">
                    <div class="channel-info">
                        <h5>${user.displayName}</h5>
                        <p>Establish direct pipeline link...</p>
                    </div>
                </button>
            `;
        }).join('');
        
        // Assign event handlers to active rows
        document.querySelectorAll(".channel-row").forEach(row => {
            row.addEventListener("click", () => {
                document.querySelectorAll(".channel-row").forEach(r => r.classList.remove("active"));
                row.classList.add("active");
                activeChannelUserId = row.dataset.userId;
                Chat.openPipeline(activeChannelUserId);
            });
        });
    },
    
    openPipeline: (partnerId) => {
        const header = document.getElementById("chat-active-header");
        const inputForm = document.getElementById("chat-input-form");
        const users = DB.getUsers();
        const partner = users.find(u => u.id === partnerId);
        
        if (!partner) return;
        
        header.innerHTML = `
            <img src="${partner.avatar}" alt="Avatar" class="user-avatar">
            <div>
                <h4>${partner.displayName}</h4>
                <p style="font-size: 0.75rem; color: var(--secondary-neon);">QUANTUM ENCRYPTED PIPELINE</p>
            </div>
        `;
        
        inputForm.classList.remove("hidden");
        Chat.renderMessages();
    },
    
    renderMessages: () => {
        const messagesStream = document.getElementById("chat-messages-stream");
        const allMessages = DB.getMessages();
        const currentUser = Auth.getCurrentUser();
        
        // Filter message nodes explicitly assigned between these entities
        const pipelineMessages = allMessages.filter(m => 
            (m.sender === currentUser.id && m.receiver === activeChannelUserId) ||
            (m.sender === activeChannelUserId && m.receiver === currentUser.id)
        );
        
        if (pipelineMessages.length === 0) {
            messagesStream.innerHTML = `<p class="select-prompt">Channel payload clear. Transmission log empty.</p>`;
            return;
        }
        
        messagesStream.innerHTML = pipelineMessages.map(m => {
            const isSent = m.sender === currentUser.id;
            return `
                <div class="msg-bubble ${isSent ? 'sent' : 'received'}">
                    ${m.text}
                </div>
            `;
        }).join('');
        
        messagesStream.scrollTop = messagesStream.scrollHeight;
    },
    
    bindEvents: () => {
        const form = document.getElementById("chat-input-form");
        const field = document.getElementById("chat-message-field");
        const currentUser = Auth.getCurrentUser();
        
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = field.value.trim();
            if (!text || !activeChannelUserId) return;
            
            const allMessages = DB.getMessages();
            allMessages.push({
                sender: currentUser.id,
                receiver: activeChannelUserId,
                text: text,
                timestamp: Date.now()
            });
            
            DB.saveMessages(allMessages);
            field.value = "";
            Chat.renderMessages();
        });
    }
};