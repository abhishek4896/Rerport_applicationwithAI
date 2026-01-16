import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const Toast = ({ 
  id,
  type = 'info', 
  title, 
  message, 
  onClose,
  duration = 2000 
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose(id);
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [id, duration, onClose]);

  const config = {
    success: {
      bgColor: 'bg-green-100',
      borderColor: 'border-green-300',
      textColor: 'text-green-900',
      iconColor: 'text-green-600',
      Icon: CheckCircle
    },
    error: {
      bgColor: 'bg-red-100',
      borderColor: 'border-red-300',
      textColor: 'text-red-900',
      iconColor: 'text-red-600',
      Icon: XCircle
    },
    warning: {
      bgColor: 'bg-yellow-100',
      borderColor: 'border-yellow-300',
      textColor: 'text-yellow-900',
      iconColor: 'text-yellow-600',
      Icon: AlertTriangle
    },
    info: {
      bgColor: 'bg-blue-100',
      borderColor: 'border-blue-300',
      textColor: 'text-blue-900',
      iconColor: 'text-blue-600',
      Icon: Info
    }
  };

  const { bgColor, borderColor, textColor, iconColor, Icon } = config[type];

  return (
    <div 
      className={`
        ${bgColor} ${borderColor} border rounded-lg shadow-lg p-4 mb-3
        min-w-[320px] max-w-md
        animate-slideIn
      `}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={`font-semibold ${textColor} mb-1`}>
              {title}
            </h4>
          )}
          <p className={`text-sm ${textColor}`}>
            {message}
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={() => onClose(id)}
          className={`${textColor} hover:opacity-70 flex-shrink-0 transition-opacity`}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Toast;