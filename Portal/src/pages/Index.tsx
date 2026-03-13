"use client";

import { useState } from "react";
import { LoginScreen } from "@/components/LoginScreen";
import { WesternNationalDashboard } from "@/components/WesternNationalDashboard";

export default function Page() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <WesternNationalDashboard onLogout={handleLogout} />;
}
