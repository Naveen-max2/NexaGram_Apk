import { Auth } from './auth.js';
import { DB } from './database.js';

export const Profile = {
    syncDashboard: () => {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) return;
        
        // Element bindings updates
        document.getElementById("profile-display-name").innerHTML = `${currentUser.displayName} <i data-lucide="badge-check" class="verified-badge"></i>`;
        document.getElementById("profile-display-username").innerText = `@${currentUser.username}`;
        document.getElementById("profile-display-bio").innerText = currentUser.bio || "No localized definition structural trace.";
        
        // Sync static numerical array states
        const personalPostsCount = DB.getPosts().filter(p => p.userId === currentUser.id).length;
        document.getElementById("stat-posts").innerText = personalPostsCount;
        
        // Update user contextual imagery bindings globally
        document.querySelectorAll(".current-user-avatar").forEach(img => {
            img.src = currentUser.avatar;
        });
        
        Profile.renderGalleryGrid();
        lucide.createIcons();
    },
    
    renderGalleryGrid: () => {
        const grid = document.getElementById("profile-posts-grid");
        const currentUser = Auth.getCurrentUser();
        const personalPosts = DB.getPosts().filter(p => p.userId === currentUser.id);
        
        if (personalPosts.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <i data-lucide="camera"></i>
                    <p>No operational media items discovered in your timeline registry.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        grid.innerHTML = personalPosts.map(post => {
            return `
                <div class="explore-tile glass-card">
                    <img src="${post.media || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80'}" alt="Grid Media">
                    <div class="explore-tile-overlay">
                        <span><i data-lucide="heart" style="display:inline-block; vertical-align:middle;"></i> ${post.likes.length}</span>
                    </div>
                </div>
            `;
        }).join('');
        lucide.createIcons();
    }
};