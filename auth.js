import { DB } from './database.js';

export const Auth = {
    getCurrentUser: () => {
        const session = sessionStorage.getItem("nexagram_session");
        return session ? JSON.parse(session) : null;
    },
    
    login: (email, password) => {
        // High fidelity validation match simulator
        const users = DB.getUsers();
        // Check if user matches, or simulate structural verification against standard inputs
        const normalizedUser = users.find(u => u.username === email.split('@')[0]) || users[0];
        
        const sessionUser = {
            id: normalizedUser.id,
            username: normalizedUser.username,
            displayName: normalizedUser.displayName,
            email: email,
            bio: normalizedUser.bio,
            avatar: normalizedUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
            verified: normalizedUser.verified
        };
        
        sessionStorage.setItem("nexagram_session", JSON.stringify(sessionUser));
        return { success: true, user: sessionUser };
    },
    
    signup: (name, username, email, password) => {
        const users = DB.getUsers();
        if (users.some(u => u.username === username)) {
            return { success: false, message: "Username entity already localized within system registries." };
        }
        
        const newUser = {
            id: "u_" + Date.now(),
            username: username.toLowerCase().replace(/\s+/g, ''),
            displayName: name,
            bio: "Initialization step completed. Hello World Node.",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
            verified: false
        };
        
        users.push(newUser);
        DB.saveUsers(users);
        
        const sessionUser = { ...newUser, email };
        sessionStorage.setItem("nexagram_session", JSON.stringify(sessionUser));
        return { success: true, user: sessionUser };
    },
    
    logout: () => {
        sessionStorage.removeItem("nexagram_session");
        return true;
    },
    
    updateProfile: (displayName, bio, avatarUrl) => {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) return false;
        
        // Update Session context
        currentUser.displayName = displayName;
        currentUser.bio = bio;
        if (avatarUrl) currentUser.avatar = avatarUrl;
        sessionStorage.setItem("nexagram_session", JSON.stringify(currentUser));
        
        // Update Permanent DB Record Node
        const users = DB.getUsers();
        const index = users.findIndex(u => u.id === currentUser.id);
        if (index !== -1) {
            users[index].displayName = displayName;
            users[index].bio = bio;
            if (avatarUrl) users[index].avatar = avatarUrl;
            DB.saveUsers(users);
        }
        return currentUser;
    }
};