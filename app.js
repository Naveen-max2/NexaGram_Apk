import { Auth } from './auth.js';
import { Feed } from './feed.js';
import { Chat } from './chat.js';
import { Profile } from './profile.js';
import { DB } from './database.js';

document.addEventListener("DOMContentLoaded", () => {
    initApplicationFramework();
});

function initApplicationFramework() {
    // Icon hydration
    lucide.createIcons();
    
    // Core structural routing mappings
    const appLoader = document.getElementById("app-loader");
    const authScreen = document.getElementById("auth-screen");
    const appScreen = document.getElementById("app-screen");
    
    // Simulate core initialization matrix check delay
    setTimeout(() => {
        appLoader.style.opacity = "0";
        setTimeout(() => appLoader.classList.add("hidden"), 500);
        
        const user = Auth.getCurrentUser();
        if (user) {
            bootDashboardPipeline();
        } else {
            authScreen.classList.remove("hidden");
        }
    }, 1200);

    setupAuthEventListeners();
    setupNavigationRouting();
    setupCoreActionHooks();
}

/* --- TOAST SYSTEM ENGINE --- */
function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

/* --- AUTH PIPELINE EVENT CAPTURING --- */
function setupAuthEventListeners() {
    const tabLogin = document.getElementById("tab-login");
    const tabSignup = document.getElementById("tab-signup");
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
    
    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("active");
        tabSignup.classList.remove("active");
        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
    });
    
    tabSignup.addEventListener("click", () => {
        tabSignup.classList.add("active");
        tabLogin.classList.remove("active");
        signupForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
    });
    
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const response = Auth.login(document.getElementById("login-email").value, document.getElementById("login-password").value);
        if (response.success) {
            showToast("Matrix validation sequence successful. Welcome.");
            document.getElementById("auth-screen").classList.add("hidden");
            bootDashboardPipeline();
        }
    });
    
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const response = Auth.signup(
            document.getElementById("signup-name").value,
            document.getElementById("signup-username").value,
            document.getElementById("signup-email").value,
            document.getElementById("signup-password").value
        );
        if (response.success) {
            showToast("Identity registered successfully.");
            document.getElementById("auth-screen").classList.add("hidden");
            bootDashboardPipeline();
        } else {
            showToast(response.message);
        }
    });

    document.getElementById("google-login-btn").addEventListener("click", () => {
        const response = Auth.login("quantum_user@nexagram.io", "pass");
        showToast("Authenticated via Quantum Auth proxy node pipeline.");
        document.getElementById("auth-screen").classList.add("hidden");
        bootDashboardPipeline();
    });
}

/* --- NAVIGATION ROUTING SYSTEM --- */
function setupNavigationRouting() {
    const navItems = document.querySelectorAll(".nav-item");
    const views = document.querySelectorAll(".app-view");
    
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navItems.forEach(i => i.classList.remove("active"));
            views.forEach(v => v.classList.add("hidden"));
            
            item.classList.add("active");
            const target = item.dataset.target;
            document.getElementById(target).classList.remove("hidden");
            
            // Contextual processing parameters triggers
            if (target === "chat-view") Chat.init();
            if (target === "profile-view") Profile.syncDashboard();
            if (target === "explore-view") loadExploreGridPayload();
            if (target === "reels-view") loadReelsPayload();
        });
    });
    
    document.getElementById("logout-btn").addEventListener("click", () => {
        Auth.logout();
        showToast("Pipeline connection closed.");
        document.getElementById("app-screen").classList.add("hidden");
        document.getElementById("auth-screen").classList.remove("hidden");
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        showToast("Visual theme state modulated.");
    });
}

/* --- DISCOVER ENGINE & VERTICAL CLIPS PRE-LOADERS --- */
function loadExploreGridPayload() {
    const grid = document.getElementById("explore-grid");
    const posts = DB.getPosts();
    grid.innerHTML = posts.map(p => `
        <div class="explore-tile glass-card">
            <img src="${p.media || 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400'}" alt="Explore item">
            <div class="explore-tile-overlay"><i data-lucide="eye"></i> View</div>
        </div>
    `).join('');
    lucide.createIcons();
}

function loadReelsPayload() {
    const container = document.getElementById("reels-container");
    const reels = DB.getReels();
    container.innerHTML = reels.map(r => `
        <div class="reel-viewport">
            <video src="${r.videoUrl}" class="reel-video" loop autoplay muted></video>
            <div class="reel-overlay-details">
                <div class="reel-meta-user">
                    <img src="${r.userAvatar}"> <span>@${r.username}</span>
                </div>
                <p>${r.caption}</p>
            </div>
            <div class="reel-sidebar-actions">
                <div class="reel-action-btn"><i data-lucide="heart"></i><span>${r.likes}</span></div>
                <div class="reel-action-btn"><i data-lucide="message-square"></i><span>24</span></div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

/* --- CORE ACTION HOOK REGISTRATIONS --- */
function setupCoreActionHooks() {
    // Local File attachment rendering hook simulation
    const fileInput = document.getElementById("post-file-input");
    let calculatedMockUrl = "";
    
    fileInput.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
            calculatedMockUrl = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80";
            document.getElementById("file-selected-hook").innerText = e.target.files[0].name;
        }
    });

    document.getElementById("submit-post-btn").addEventListener("click", () => {
        const content = document.getElementById("post-input").value.trim();
        if (!content) {
            showToast("Cannot broadcast an unassigned clear signal array.");
            return;
        }
        
        Feed.createNewPost(content, calculatedMockUrl);
        showToast("Data array published to pipeline.");
        
        // Reset state variables
        document.getElementById("post-input").value = "";
        calculatedMockUrl = "";
        document.getElementById("file-selected-hook").innerText = "";
    });
    
    // Modal Management Framework hooks
    const modal = document.getElementById("profile-modal");
    document.getElementById("edit-profile-trigger").addEventListener("click", () => {
        const u = Auth.getCurrentUser();
        document.getElementById("edit-display-name").value = u.displayName;
        document.getElementById("edit-bio").value = u.bio;
        document.getElementById("edit-avatar-url").value = u.avatar;
        modal.classList.remove("hidden");
    });
    
    document.getElementById("close-profile-modal").addEventListener("click", () => modal.classList.add("hidden"));
    
    document.getElementById("edit-profile-form").addEventListener("submit", (e) => {
        e.preventDefault();
        Auth.updateProfile(
            document.getElementById("edit-display-name").value,
            document.getElementById("edit-bio").value,
            document.getElementById("edit-avatar-url").value
        );
        modal.classList.add("hidden");
        Profile.syncDashboard();
        showToast("Profile identity structure recompiled.");
    });
}

function bootDashboardPipeline() {
    document.getElementById("app-screen").classList.remove("hidden");
    const currentUser = Auth.getCurrentUser();
    
    // Hydrate universal avatar placeholders
    document.querySelectorAll(".current-user-avatar").forEach(img => {
        img.src = currentUser.avatar;
    });
    
    Feed.renderStories();
    Feed.renderPosts();
}