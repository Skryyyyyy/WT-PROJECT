// Demo Feature - User Authentication Module
// Created: November 26, 2025

class UserAuth {
  constructor() {
    this.users = [];
    this.sessions = new Map();
  }

  // Register new user
  register(username, email, password) {
    const user = {
      id: Date.now(),
      username,
      email,
      password: this.hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    this.users.push(user);
    console.log(`✅ User ${username} registered successfully!`);
    return user;
  }

  // Login user
  login(username, password) {
    const user = this.users.find((u) => u.username === username);

    if (!user) {
      throw new Error("User not found");
    }

    if (user.password !== this.hashPassword(password)) {
      throw new Error("Invalid password");
    }

    const sessionId = this.generateSessionId();
    this.sessions.set(sessionId, user.id);

    console.log(`✅ User ${username} logged in!`);
    return { sessionId, user };
  }

  // Logout user
  logout(sessionId) {
    this.sessions.delete(sessionId);
    console.log("✅ User logged out");
  }

  // Helper: Hash password (simple demo)
  hashPassword(password) {
    return `hashed_${password}_${Date.now()}`;
  }

  // Helper: Generate session ID
  generateSessionId() {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Get user by session
  getUserBySession(sessionId) {
    const userId = this.sessions.get(sessionId);
    return this.users.find((u) => u.id === userId);
  }
}

// Demo Usage
const auth = new UserAuth();

// Register users
auth.register("john_doe", "john@example.com", "password123");
auth.register("jane_smith", "jane@example.com", "securepass");

// Login
const { sessionId } = auth.login("john_doe", "password123");

// Get user info
const currentUser = auth.getUserBySession(sessionId);
console.log("Current User:", currentUser);

// Logout
auth.logout(sessionId);

module.exports = UserAuth;
