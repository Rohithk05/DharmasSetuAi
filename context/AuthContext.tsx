
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User, Lawyer } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  bookmarks: number[];
  login: (user: User, remember?: boolean) => void;
  logout: () => void;
  toggleBookmark: (lawyerId: number) => void;
  isBookmarked: (lawyerId: number) => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [bookmarks, setBookmarks] = useState<number[]>([]);

  useEffect(() => {
    // Check for a logged-in user in both local and session storage
    const storedUserJson = localStorage.getItem('dharmaUser') || sessionStorage.getItem('dharmaUser');
    if (storedUserJson) {
      const parsedUser = JSON.parse(storedUserJson);
      setUser(parsedUser);
      // Bookmarks are always in localStorage tied to user ID for persistence across sessions
      const storedBookmarks = localStorage.getItem(`dharmaBookmarks_${parsedUser.id}`);
      if(storedBookmarks) {
        setBookmarks(JSON.parse(storedBookmarks));
      }
    }
  }, []);

  const login = (userData: User, remember: boolean = false) => {
    setUser(userData);
    
    // Clear any previous session info from both storages
    localStorage.removeItem('dharmaUser');
    sessionStorage.removeItem('dharmaUser');

    if (remember) {
      localStorage.setItem('dharmaUser', JSON.stringify(userData));
    } else {
      sessionStorage.setItem('dharmaUser', JSON.stringify(userData));
    }
    
    // Load bookmarks for the logged-in user
    const storedBookmarks = localStorage.getItem(`dharmaBookmarks_${userData.id}`);
    if (storedBookmarks) {
      setBookmarks(JSON.parse(storedBookmarks));
    } else {
      setBookmarks([]);
    }
  };

  const logout = () => {
    setUser(null);
    setBookmarks([]);
    // Clear user from both storages on logout
    localStorage.removeItem('dharmaUser');
    sessionStorage.removeItem('dharmaUser');
  };

  const toggleBookmark = (lawyerId: number) => {
    if (!user) return;
    let updatedBookmarks;
    if (bookmarks.includes(lawyerId)) {
      updatedBookmarks = bookmarks.filter(id => id !== lawyerId);
    } else {
      updatedBookmarks = [...bookmarks, lawyerId];
    }
    setBookmarks(updatedBookmarks);
    // Always store bookmarks in localStorage for persistence
    localStorage.setItem(`dharmaBookmarks_${user.id}`, JSON.stringify(updatedBookmarks));
  };
  
  const isBookmarked = (lawyerId: number) => bookmarks.includes(lawyerId);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, bookmarks, login, logout, toggleBookmark, isBookmarked }}>
      {children}
    </AuthContext.Provider>
  );
};
