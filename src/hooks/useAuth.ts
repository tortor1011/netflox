"use client";

import { useState, useEffect } from "react";
import { Movie } from "@/types/movie";

interface UserState {
  isLoggedIn: boolean;
  name: string;
  email: string;
  myList: Movie[];
}

const DEFAULT_STATE: UserState = {
  isLoggedIn: false,
  name: "",
  email: "",
  myList: [],
};

export function useAuth() {
  const [state, setState] = useState<UserState>(DEFAULT_STATE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = localStorage.getItem("netflox_user");
      if (stored) {
        try {
          setState(JSON.parse(stored));
        } catch {
          console.error("Failed to parse user state");
        }
      }

      setMounted(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const login = (email: string) => {
    const newState = {
      isLoggedIn: true,
      name: email.split("@")[0],
      email,
      myList: state.myList,
    };
    setState(newState);
    localStorage.setItem("netflox_user", JSON.stringify(newState));
  };

  const logout = () => {
    setState(DEFAULT_STATE);
    localStorage.setItem("netflox_user", JSON.stringify(DEFAULT_STATE));
  };

  const toggleMyList = (movie: Movie) => {
    const exists = state.myList.find((m) => m.id === movie.id);
    let newList;
    if (exists) {
      newList = state.myList.filter((m) => m.id !== movie.id);
    } else {
      newList = [...state.myList, movie];
    }

    const newState = { ...state, myList: newList };
    setState(newState);
    if (state.isLoggedIn) {
      localStorage.setItem("netflox_user", JSON.stringify(newState));
    }
  };

  const isInMyList = (id: number) => {
    return state.myList.some((m) => m.id === id);
  };

  return {
    ...state,
    mounted,
    login,
    logout,
    toggleMyList,
    isInMyList,
  };
}
