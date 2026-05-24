import { DB } from './database.js';
import { Auth } from './auth.js';

export const Feed = {
    renderStories: () => {
        const tray = document.getElementById("stories-tray");
        const currentUser = Auth.getCurrentUser();
        const stories = DB.getStories();
        
        tray.innerHTML = stories.map(story => {
            const avatar = story.systemSelf ? currentUser.avatar : story.avatar;
            return `
                <div class="story-node">
                    <div class="story-avatar-ring">
                        <img src="${avatar}" alt="${story.username}">
                    </div>
                    <span>${story.username}</span>
                </div>
            `;
        }).join('');
    },
    
    renderPosts: () => {
        const stream = document.getElementById("posts-stream");
        const posts = DB.getPosts();
        const users = DB.getUsers();
        const currentUser = Auth.getCurrentUser();
        
        if (posts.length === 0) {
            stream.innerHTML = `
                <div class="empty-state">
                    <i data-lucide="layers"></i>
                    <p>The global matrix stream is completely clear.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        // Render posts inside functional template
        stream.innerHTML = posts.map(post => {
            const author = users.find(u => u.id === post.userId) || { displayName: "Unknown Node", username: "unknown", avatar: "" };
            const isLiked = post.likes.includes(currentUser.id);
            
            return `
                <div class="glass-card post-card" data-post-id="${post.id}">
                    <div class="post-card-header">
                        <div class="post-meta-identity">
                            <img src="${author.avatar}" alt="Avatar" class="user-avatar">
                            <div>
                                <h4>${author.displayName} ${author.verified ? '<i data-lucide="badge-check" class="verified-badge"></i>' : ''}</h4>
                                <span class="post-timestamp">@${author.username} • ${post.timestamp}</span>
                            </div>
                        </div>
                        <button class="btn-icon"><i data-lucide="more-horizontal"></i></button>
                    </div>
                    <div class="post-card-body">
                        <p>${post.content}</p>
                        ${post.media ? `<img src="${post.media}" class="post-media-attachment" alt="Post Payload">` : ''}
                    </div>
                    <div class="post-card-actions">
                        <button class="action-trigger toggle-like-btn ${isLiked ? 'active-like' : ''}">
                            <i data-lucide="heart" ${isLiked ? 'fill="#ff2d55" stroke="#ff2d55"' : ''}></i> 
                            <span>${post.likes.length}</span>
                        </button>
                        <button class="action-trigger"><i data-lucide="message-circle"></i> <span>${post.comments.length}</span></button>
                        <button class="action-trigger"><i data-lucide="send"></i></button>
                    </div>
                    <div class="comments-segment">
                        <div class="comments-stream">
                            ${post.comments.map(c => `
                                <div class="comment-node">
                                    <strong>@${c.username}</strong>${c.text}
                                </div>
                            `).join('')}
                        </div>
                        <div class="comment-input-row">
                            <input type="text" class="post-comment-input" placeholder="Append structural remark...">
                            <button class="btn-neon-sm submit-comment-btn">Post</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        lucide.createIcons();
        Feed.hookPostInteractions();
    },
    
    hookPostInteractions: () => {
        const currentUser = Auth.getCurrentUser();
        
        document.querySelectorAll(".post-card").forEach(card => {
            const postId = card.dataset.postId;
            
            // Like mechanism routing
            card.querySelector(".toggle-like-btn").addEventListener("click", () => {
                const posts = DB.getPosts();
                const target = posts.find(p => p.id === postId);
                if (!target) return;
                
                if (target.likes.includes(currentUser.id)) {
                    target.likes = target.likes.filter(id => id !== currentUser.id);
                } else {
                    target.likes.push(currentUser.id);
                }
                DB.savePosts(posts);
                Feed.renderPosts();
            });
            
            // Comment submission mechanism routing
            card.querySelector(".submit-comment-btn").addEventListener("click", () => {
                const input = card.querySelector(".post-comment-input");
                if (!input.value.trim()) return;
                
                const posts = DB.getPosts();
                const target = posts.find(p => p.id === postId);
                if (!target) return;
                
                target.comments.push({
                    username: currentUser.username,
                    text: input.value.trim()
                });
                
                DB.savePosts(posts);
                Feed.renderPosts();
            });
        });
    },
    
    createNewPost: (content, mediaUrl) => {
        const currentUser = Auth.getCurrentUser();
        const posts = DB.getPosts();
        
        const newPost = {
            id: "p_" + Date.now(),
            userId: currentUser.id,
            content: content,
            media: mediaUrl || "",
            mediaType: mediaUrl ? "image" : "",
            timestamp: "Just now",
            likes: [],
            comments: []
        };
        
        posts.unshift(newPost);
        DB.savePosts(posts);
        Feed.renderPosts();
        return true;
    }
};