import React, { useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import Button from '../../ui/Button';

const ImageComponent = ({ component, onUpdate }) => {
  const [imageData, setImageData] = useState(
    component.content || {
      url: '',
      alt: '',
      caption: ''
    }
  );

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const updated = {
        ...imageData,
        url: reader.result
      };
      setImageData(updated);
      onUpdate({ content: updated });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    const updated = {
      ...imageData,
      url: ''
    };
    setImageData(updated);
    onUpdate({ content: updated });
  };

  const handleFieldChange = (field, value) => {
    const updated = {
      ...imageData,
      [field]: value
    };
    setImageData(updated);
    onUpdate({ content: updated });
  };

  return (
    <div className="space-y-3">
      {/* Image Upload Area */}
      {!imageData.url ? (
        <label className="block cursor-pointer">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#032D60] hover:bg-blue-50 transition-colors">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-1">Click to upload image</p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
      ) : (
        <div className="relative">
          <img
            src={imageData.url}
            alt={imageData.alt || 'Uploaded image'}
            className="w-full rounded-lg border border-gray-300"
          />
          <button
            onClick={handleRemoveImage}
            className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Image Details */}
      <div className="space-y-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Alt Text
          </label>
          <input
            type="text"
            value={imageData.alt}
            onChange={(e) => handleFieldChange('alt', e.target.value)}
            placeholder="Describe the image..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Caption
          </label>
          <input
            type="text"
            value={imageData.caption}
            onChange={(e) => handleFieldChange('caption', e.target.value)}
            placeholder="Add a caption..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60]"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageComponent;