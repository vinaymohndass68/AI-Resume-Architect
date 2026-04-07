import React, { useState, useRef } from 'react';
import { editPhoto } from '../services/geminiService';
import { Loader2, Upload, Wand2, RefreshCcw, Image as ImageIcon, Briefcase, User } from 'lucide-react';

interface PhotoEditorProps {
  currentPhoto: string | null;
  onPhotoUpdate: (newPhoto: string | null) => void;
}

const PhotoEditor: React.FC<PhotoEditorProps> = ({ currentPhoto, onPhotoUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [prompt, setPrompt] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quickActions = [
    { label: 'Remove Background', prompt: 'Remove the background and replace it with a clean, solid white background.', icon: <ImageIcon className="w-3 h-3" /> },
    { label: 'Add Suit & Tie', prompt: 'Add professional business attire including a dark suit and a tie.', icon: <Briefcase className="w-3 h-3" /> },
    { label: 'Office Background', prompt: 'Replace the background with a modern, professional, slightly blurred office interior.', icon: <User className="w-3 h-3" /> },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotoUpdate(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiEdit = async () => {
    if (!currentPhoto || !prompt.trim()) return;

    setIsEditing(true);
    try {
      const newPhoto = await editPhoto(currentPhoto, prompt);
      onPhotoUpdate(newPhoto);
      setPrompt('');
    } catch (error) {
      alert("Failed to edit photo. Please try again.");
    } finally {
      setIsEditing(false);
    }
  };

  const applyQuickAction = (actionPrompt: string) => {
    setPrompt(actionPrompt);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
      <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
        <Upload className="w-5 h-5 text-blue-600" />
        Profile Photo
      </h3>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Photo Preview Area */}
        <div className="flex-shrink-0">
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-md mx-auto md:mx-0 group">
            {currentPhoto ? (
              <img 
                src={currentPhoto} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <Upload className="w-8 h-8" />
              </div>
            )}
            
            {/* Hover overlay to trigger upload */}
            <div 
              className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="text-white text-xs font-medium">Change Photo</span>
            </div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {/* Controls */}
        <div className="flex-grow w-full space-y-4">
          {!currentPhoto ? (
            <div className="text-center md:text-left text-slate-500 text-sm mt-4">
              <p>Upload a professional headshot to get started.</p>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
              >
                Select Image
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className="block text-sm font-medium text-slate-700">
                  AI Photo Editor
                </label>
                <button 
                  onClick={() => onPhotoUpdate(null)}
                  className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 mb-1"
                >
                  <RefreshCcw className="w-3 h-3" /> Remove Photo
                </button>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2 mb-2">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => applyQuickAction(action.prompt)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-medium transition-colors border border-slate-200"
                  >
                    {action.icon}
                    {action.label}
                  </button>
                ))}
              </div>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your edits..."
                  className="flex-grow px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleAiEdit()}
                />
                <button
                  onClick={handleAiEdit}
                  disabled={isEditing || !prompt.trim()}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  {isEditing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                  <span className="hidden sm:inline">Edit</span>
                </button>
              </div>
              
              <p className="text-[10px] text-slate-400 italic">
                Tip: Describe any changes, like "Make lighting warmer" or "Remove glasses".
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotoEditor;