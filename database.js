/**
 * NEXAGRAM HIGH-FIDELITY SIMULATED STORAGE DATABASE (LOCAL MATRIX ENGINE)
 * Designed to replace an asynchronous database with consistent local states.
 */

const SEED_USERS = [
    { id: "u1", username: "cyber_ghost", displayName: "Ghost Runner", bio: "Mapping the decentralized mainframe grid lines.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", verified: true },
    { id: "u2", username: "neon_aurora", displayName: "Aurora Light", bio: "Visualizing parallel realities via procedural design syntax.", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80", verified: false },
    { id: "u3", username: "neural_mind", displayName: "Dr. Kaelen", bio: "Synaptic architectural engineering manager.", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80", verified: true }
];

const SEED_POSTS = [
    {
        id: "p1",
        userId: "u1",
        content: "Just fully calibrated the core sub-routing systems on the NexaGram protocol layer. The latency vector matches theoretical zero metrics! ✨ #NexaGram2026 #CyberAesthetic",
        media: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
        mediaType: "image",
        timestamp: "2 hours ago",
        likes: ["u2"],
        comments: [
            { username: "neon_aurora", text: "Incredible rendering speed across terminal nodes!" }
        ]
    },
    {
        id: "p2",
        userId: "u3",
        content: "Behold the quantum computational lattice frame structural array. Synthesizing light fields dynamically.",
        media: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
        mediaType: "image",
        timestamp: "Yesterday",
        likes: [],
        comments: []
    }
];

const SEED_REELS = [
    { id: "r1", userId: "u2", userAvatar: SEED_USERS[1].avatar, username: "neon_aurora", caption: "Algorithmic chromatic dreamscapes 🌌 #CyberAesthetic", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32120-large.mp4", likes: 542 },
    { id: "r2", userId: "u1", userAvatar: SEED_USERS[0].avatar, username: "cyber_ghost", caption: "Walking through the Tokyo mainframe neon sector grid.", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-neon-light-from-street-signs-on-a-wet-street-42798-large.mp4", likes: 1205 }
];

const SEED_STORIES = [
    { id: "s1", username: "Your Story", avatar: "", systemSelf: true },
    { id: "s2", username: "cyber_ghost", avatar: SEED_USERS[0].avatar },
    { id: "s3", username: "neon_aurora", avatar: SEED_USERS[1].avatar },
    { id: "s4", username: "neural_mind", avatar: SEED_USERS[2].avatar }
];

// Fallback dynamic initialization checks
if (!localStorage.getItem("nexagram_users")) localStorage.setItem("nexagram_users", JSON.stringify(SEED_USERS));
if (!localStorage.getItem("nexagram_posts")) localStorage.setItem("nexagram_posts", JSON.stringify(SEED_POSTS));
if (!localStorage.getItem("nexagram_reels")) localStorage.setItem("nexagram_reels", JSON.stringify(SEED_REELS));
if (!localStorage.getItem("nexagram_stories")) localStorage.setItem("nexagram_stories", JSON.stringify(SEED_STORIES));
if (!localStorage.getItem("nexagram_messages")) localStorage.setItem("nexagram_messages", JSON.stringify([]));

export const DB = {
    getUsers: () => JSON.parse(localStorage.getItem("nexagram_users")),
    saveUsers: (data) => localStorage.setItem("nexagram_users", JSON.stringify(data)),
    
    getPosts: () => JSON.parse(localStorage.getItem("nexagram_posts")),
    savePosts: (data) => localStorage.setItem("nexagram_posts", JSON.stringify(data)),
    
    getReels: () => JSON.parse(localStorage.getItem("nexagram_reels")),
    getStories: () => JSON.parse(localStorage.getItem("nexagram_stories")),
    
    getMessages: () => JSON.parse(localStorage.getItem("nexagram_messages")),
    saveMessages: (data) => localStorage.setItem("nexagram_messages", JSON.stringify(data))
};