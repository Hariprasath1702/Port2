"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen = ({ onLogin }: LoginScreenProps) => {
  const [pinNumber, setPinNumber] = useState("");
  const [passCode, setPassCode] = useState("");
  const [error, setError] = useState("");
  const [pinError, setPinError] = useState("");
  const [passCodeError, setPassCodeError] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const handlePinNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numeric input with max 20 digits
    if (value === "" || (/^\d+$/.test(value) && value.length <= 20)) {
      setPinNumber(value);
      setPinError(""); // Clear pin-specific error when user starts typing
      setError(""); // Clear general error when user starts typing
    }
  };

  const handlePassCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numeric input with max 20 digits
    if (value === "" || (/^\d+$/.test(value) && value.length <= 20)) {
      setPassCode(value);
      setPassCodeError(""); // Clear passcode-specific error when user starts typing
      setError(""); // Clear general error when user starts typing
    }
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if account is locked
    if (isLocked) {
      return;
    }

    // Reset any previous errors
    setError("");
    setPinError("");
    setPassCodeError("");

    let hasValidationErrors = false;

    // Validate PIN Number
    if (pinNumber.trim() === "") {
      setPinError("PIN Number is required");
      hasValidationErrors = true;
    }

    // Validate Pass Code
    if (passCode.trim() === "") {
      setPassCodeError("Pass Code is required");
      hasValidationErrors = true;
    }

    // If there are validation errors, don't proceed
    if (hasValidationErrors) {
      return;
    }

    // Check if credentials are correct
    if (pinNumber !== "12345" || passCode !== "67890") {
      const newFailedAttempts = failedAttempts + 1;
      setFailedAttempts(newFailedAttempts);

      if (newFailedAttempts >= 5) {
        setIsLocked(true);
        setError("Your account has been locked due to too many failed attempts. Please contact an administrator to reset.");
      } else {
        setError("Invalid PIN Number or Pass Code. Please try again.");
      }
      return;
    }

    // If validation passes and credentials are correct, call the onLogin function
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-xl border-0">
        <CardContent className="p-8">
          <form onSubmit={handleSignIn} className="text-center space-y-6">
            {/* Logo */}
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">A</span>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold text-gray-900">
                Audit Portal
              </h1>
              <p className="text-gray-600 text-sm">
                Login to access your audit dashboard
              </p>
            </div>

            {/* General Error message */}
            {error && (
              <Alert
                variant="destructive"
                className="bg-red-50 text-red-800 border-red-200"
              >
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Form */}
            <div className="space-y-4">
              <div className="text-left">
                <Label
                  htmlFor="pin"
                  className="text-sm font-medium text-gray-700"
                >
                  PIN Number
                </Label>
                <div className="mt-1 relative">
                  <Input
                    id="pin"
                    type="text"
                    placeholder="Enter your PIN"
                    value={pinNumber}
                    onChange={handlePinNumberChange}
                    maxLength={20}
                    className={`pl-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500 ${pinError ? 'border-red-500' : ''}`}
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      className="h-4 w-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                </div>
                {pinError && (
                  <p className="mt-1 text-sm text-red-600">{pinError}</p>
                )}
              </div>

              <div className="text-left">
                <Label
                  htmlFor="passcode"
                  className="text-sm font-medium text-gray-700"
                >
                  Pass Code
                </Label>
                <div className="mt-1 relative">
                  <Input
                    id="passcode"
                    type="password"
                    value={passCode}
                    onChange={handlePassCodeChange}
                    placeholder="Enter your Pass code"
                    maxLength={20}
                    className={`pl-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500 ${passCodeError ? 'border-red-500' : ''}`}
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      className="h-4 w-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                </div>
                {passCodeError && (
                  <p className="mt-1 text-sm text-red-600">{passCodeError}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLocked}
                className={`w-full py-2.5 shadow-md transition-all duration-200 ${
                  isLocked
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
                } text-white`}
              >
                {isLocked ? 'Account Locked' : 'Login'}
              </Button>

              {/* Login hint */}
              <div className="text-center">
                <p className="text-xs text-gray-400 font-light">
                  PIN Number: 12345, Pass Code: 67890
                </p>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
