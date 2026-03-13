import React, { useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Check, AlertTriangle } from "lucide-react";

interface CustomAlertProps {
  isOpen: boolean;
  onClose: () => void;
  type: "success" | "warning" | "confirm";
  title: string;
  message: string;
  subMessage?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  showCancel?: boolean;
  customContent?: React.ReactNode;
  hideOkButton?: boolean;
  fullScreenBlank?: boolean;
}

export const CustomAlert: React.FC<CustomAlertProps> = ({
  isOpen,
  onClose,
  type,
  title,
  message,
  subMessage,
  onConfirm,
  onCancel,
  showCancel = false,
  customContent,
  hideOkButton = false,
  fullScreenBlank = false,
}) => {
  const handleCancel = useCallback(() => {
    if (onCancel) {
      onCancel();
    } else {
      onClose();
    }
  }, [onCancel, onClose]);

  // Prevent scrolling and handle keyboard events when modal is open
  useEffect(() => {
    if (isOpen) {
      // Prevent scrolling
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";

      // Handle escape key for cancel action
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && showCancel) {
          handleCancel();
        }
      };

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = originalStyle;
        document.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      // Ensure scrolling is restored when modal is closed
      document.body.style.overflow = "";
    }
  }, [isOpen, showCancel, handleCancel]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    } else {
      onClose();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-center pt-24 ${
        fullScreenBlank ? "bg-white" : "bg-black bg-opacity-50"
      }`}
      onClick={(e) => e.stopPropagation()}
      onScroll={(e) => e.preventDefault()}
      style={{ overscrollBehavior: "none" }}
    >
      <div
        className="relative bg-white rounded-lg shadow-2xl max-w-lg w-full mx-4 border border-gray-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Alert Content */}
        <div className="px-8 py-6">
          {title && (
            <div className="flex items-center gap-3 mb-4">
              {type === "confirm" && (
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-orange-500" />
                </div>
              )}
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            </div>
          )}

          <div className="space-y-3">
            {type === "success" ? (
              <p className="text-base text-gray-800 font-bold">{message}</p>
            ) : (
              <p className="text-base text-gray-800">{message}</p>
            )}
            {subMessage && (
              <p className="text-sm text-gray-600">{subMessage}</p>
            )}
            {customContent && customContent}
          </div>
        </div>

        {/* Alert Actions */}
        {!hideOkButton && (
          <div className="px-8 py-4 bg-gray-50 rounded-b-lg flex justify-end gap-3">
            {showCancel && (
              <Button
                variant="outline"
                onClick={handleCancel}
                className="px-8 py-2 text-sm border-gray-300 hover:bg-gray-100"
              >
                No
              </Button>
            )}
            <Button
              onClick={handleConfirm}
              className={`px-8 py-2 text-sm ${
                type === "confirm"
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-blue-600 hover:bg-blue-700"
              } text-white font-medium`}
            >
              {showCancel ? "Yes" : "OK"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
