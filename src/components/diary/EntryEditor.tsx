'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Maximize2, Minimize2, Heart, Tag, Save, X, Type, Keyboard, Image } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import { Mood, DiaryEntry } from '@/types';
import { VoiceInput } from '@/components/ui/VoiceInput';

interface EntryEditorProps {
  selectedMood: Mood | null;
  initialEntry?: Partial<DiaryEntry>;
  onSave?: (entry: Partial<DiaryEntry>) => void;
}

const AI_PROMPTS = [
  "What's one thing that made you smile today?",
  "Describe a moment that surprised you today.",
  "What are you grateful for in this moment?",
  "If your day had a color, what would it be and why?",
  "What's one small win you had today?",
  "How does your body feel right now?",
  "What would you tell a friend who feels this way?",
];

export function EntryEditor({ selectedMood, initialEntry, onSave }: EntryEditorProps) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { token } = useAuth();
  const isDark = theme === 'dark';
  
  const [title, setTitle] = useState(initialEntry?.title || '');
  const [content, setContent] = useState(initialEntry?.content || '');
  const [tags, setTags] = useState<string[]>(initialEntry?.tags || []);
  const [isFavorite, setIsFavorite] = useState(initialEntry?.isFavorite || false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [images, setImages] = useState<string[]>(initialEntry?.images || []);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(w => w.length > 0).length;
    setWordCount(words);
  }, [content]);

  // Auto-save simulation
  useEffect(() => {
    if (!content) return;
    const timer = setTimeout(() => {
      setLastSaved(new Date());
    }, 3000);
    return () => clearTimeout(timer);
  }, [content, title]);

  const handleSave = useCallback(async () => {
    if (!selectedMood) return;
    
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);
    
    const now = new Date();
    const entryData = {
      mood: selectedMood,
      title: title || undefined,
      content,
      tags,
      images,
      isFavorite,
      entryDate: now.toISOString().split('T')[0],
      entryTime: now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
    
    try {
      const response = await fetch('/api/diary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(entryData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to save diary entry');
      }
      
      setSaveSuccess(true);
      setLastSaved(new Date());
      
      // Call onSave callback with saved entry
      onSave?.(data.entry);
      
      // Reset form after successful save
      setTimeout(() => {
        setTitle('');
        setContent('');
        setTags([]);
        setIsFavorite(false);
        setIsFocusMode(false);
        setSaveSuccess(false);
      }, 1500);
      
    } catch (error) {
      console.error('Save error:', error);
      setSaveError(error instanceof Error ? error.message : 'Failed to save');
    } finally {
      setIsSaving(false);
    }
  }, [selectedMood, title, content, tags, isFavorite, token, onSave]);

  // Keyboard shortcuts handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape to exit focus mode
      if (e.key === 'Escape' && isFocusMode) {
        setIsFocusMode(false);
      }
      // Ctrl+S to save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (selectedMood && !isSaving) {
          handleSave();
        }
      }
      // Ctrl+P to toggle prompts
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        setShowPrompts(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFocusMode, selectedMood, isSaving, handleSave]);

  const addTag = () => {
    if (newTag && !tags.includes(newTag.toLowerCase())) {
      setTags([...tags, newTag.toLowerCase()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const insertPrompt = (prompt: string) => {
    setContent(prev => prev ? `${prev}\n\n${prompt}\n` : `${prompt}\n`);
    setShowPrompts(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);

    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('image', file);

        const response = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to upload image');
        }

        setImages(prev => [...prev, data.url]);
      }
    } catch (error) {
      console.error('Image upload error:', error);
      setSaveError(error instanceof Error ? error.message : 'Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  return (
    <>
      {/* Normal Mode Editor */}
      <div className="glass-panel p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-surface-500 dark:text-surface-400">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
            {lastSaved && (
              <span className="text-xs text-surface-400">
                Saved {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowShortcuts(true)}
              className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
              title="Keyboard shortcuts"
            >
              <Keyboard className="w-5 h-5 text-surface-500" />
            </button>
            
            <button
              onClick={() => setShowPrompts(!showPrompts)}
              className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
              title={t('editor.aiPrompts')}
            >
              <Sparkles className="w-5 h-5 text-brand-500" />
            </button>
            
            <button
              onClick={() => setIsFocusMode(true)}
              disabled={!selectedMood}
              className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors disabled:opacity-50"
              title={t('editor.focusMode') || 'Focus Mode'}
            >
              <Maximize2 className="w-5 h-5 text-surface-500" />
            </button>
          </div>
        </div>

        {/* AI Prompts */}
        <AnimatePresence>
          {showPrompts && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-brand-50 dark:bg-brand-900/20 rounded-xl p-4 mb-4">
                <p className="text-sm font-medium text-brand-700 dark:text-brand-300 mb-3">
                  {t('editor.needInspiration')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {AI_PROMPTS.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => insertPrompt(prompt)}
                      className="text-sm px-3 py-1.5 bg-white dark:bg-surface-800 rounded-full border border-brand-200 dark:border-brand-800 hover:border-brand-400 transition-colors text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Title Input */}
        <div className="flex items-center gap-2 mb-4">
          <Type className="w-5 h-5 text-surface-400" />
          <input
            type="text"
            placeholder={t('editor.titlePlaceholder')}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 text-xl font-semibold bg-transparent border-none outline-none placeholder:text-surface-400 dark:text-white"
          />
        </div>

        {/* Content Textarea */}
        <textarea
          placeholder={t('editor.contentPlaceholder')}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          className="w-full resize-none bg-transparent border-none outline-none placeholder:text-surface-400 dark:text-white text-base leading-relaxed"
        />

        {/* Tags Section */}
        <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700">
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-4 h-4 text-surface-400" />
            
            {tags.map(tag => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-surface-100 dark:bg-surface-700 rounded-full"
              >
                #{tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            
            <input
              type="text"
              placeholder={t('editor.addTag')}
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTag()}
              onBlur={addTag}
              className="text-sm bg-transparent border-none outline-none placeholder:text-surface-400 w-24"
            />
          </div>
        </div>

        {/* Images Section */}
        <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700">
          <div className="flex items-center gap-2 flex-wrap mb-3">
            <Image className="w-4 h-4 text-surface-400" />
            <span className="text-sm text-surface-500">{t('editor.images') || 'Images'}</span>
          </div>
          
          {/* Image Preview Grid */}
          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-3">
              {images.map((image, index) => (
                <div key={index} className="relative group aspect-square rounded-lg overflow-hidden">
                  <img 
                    src={image} 
                    alt={`Uploaded ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 p-1 bg-black/50 hover:bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {/* Upload Button */}
          <label className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
            isDark 
              ? 'bg-surface-700 hover:bg-surface-600 text-surface-300' 
              : 'bg-surface-100 hover:bg-surface-200 text-surface-600'
          } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
            {isUploading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
              />
            ) : (
              <>
                <Image className="w-4 h-4" />
                <span className="text-sm">{t('editor.addImage') || 'Add Image'}</span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-surface-200 dark:border-surface-700">
          <div className="flex items-center gap-4">
            <span className="text-sm text-surface-500">
              {wordCount} {t('editor.wordCount')}
            </span>

            <VoiceInput
              onTranscript={(text) => setContent((prev) => prev + ' ' + text)}
            />

            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-lg transition-colors ${
                isFavorite 
                  ? 'text-red-500 bg-red-500/10 dark:bg-red-500/20' 
                  : 'text-surface-400 hover:text-red-500 hover:bg-red-500/5 dark:hover:bg-red-500/10'
              }`}
              title={t('editor.favorite')}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          <button
            onClick={handleSave}
            disabled={!selectedMood || isSaving}
            className="btn-primary flex items-center gap-2"
          >
            {isSaving ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              <Save className="w-5 h-5" />
            )}
            {isSaving ? t('editor.saving') : t('editor.save')}
          </button>
        </div>
      </div>

      {/* Focus Mode Overlay - Theme Aware */}
      <AnimatePresence mode="wait">
        {isFocusMode && selectedMood && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50"
          >
            {/* Background layers - Light/Dark aware */}
            <div className={`absolute inset-0 ${isDark ? 'bg-surface-900' : 'bg-white'}`} />
            <div 
              className="absolute inset-0"
              style={{ 
                background: `radial-gradient(ellipse at 50% 0%, ${selectedMood.color}${isDark ? '30' : '20'}, transparent 60%)`,
                opacity: isDark ? 0.3 : 0.4
              }}
            />
            
            {/* Content container */}
            <div className="relative h-full flex flex-col max-w-4xl mx-auto px-8 py-6">
              {/* Focus mode header */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center justify-between mb-6"
              >
                <button
                  onClick={() => setIsFocusMode(false)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                    isDark 
                      ? 'text-surface-400 hover:text-surface-200 hover:bg-surface-800' 
                      : 'text-surface-500 hover:text-surface-700 hover:bg-surface-100'
                  }`}
                >
                  <Minimize2 className="w-4 h-4" />
                  <span className="text-sm">{t('editor.exit')}</span>
                </button>
                
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{selectedMood.emoji}</span>
                  <div className="text-center">
                    <p className={`text-lg font-medium ${isDark ? 'text-white' : 'text-surface-900'}`}>{selectedMood.name}</p>
                    <p className={`text-xs ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
                      {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                
                <div className="w-24" />
              </motion.div>

              {/* Focus mode editor */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex-1 flex flex-col"
              >
                {/* Title in focus mode */}
                <input
                  type="text"
                  placeholder={t('editor.focusTitlePlaceholder')}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={`w-full text-2xl font-semibold bg-transparent border-none outline-none mb-4 text-center ${
                    isDark 
                      ? 'placeholder:text-surface-600 text-white' 
                      : 'placeholder:text-surface-400 text-surface-900'
                  }`}
                />
                
                {/* Main textarea */}
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={t('editor.focusContentPlaceholder')}
                  className={`flex-1 w-full bg-transparent text-xl leading-relaxed resize-none outline-none text-center ${
                    isDark 
                      ? 'placeholder:text-surface-600 text-white' 
                      : 'placeholder:text-surface-400 text-surface-900'
                  }`}
                  autoFocus
                />
              </motion.div>

              {/* Focus mode footer */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className={`flex items-center justify-between pt-6 border-t ${
                  isDark ? 'border-surface-800' : 'border-surface-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-sm ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>{wordCount} {t('editor.wordCount')}</span>
                  
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`p-2 rounded-lg transition-colors ${
                      isFavorite 
                        ? `text-red-500 ${isDark ? 'bg-red-500/20' : 'bg-red-500/10'}` 
                        : `${isDark ? 'text-surface-500 hover:text-red-500 hover:bg-red-500/10' : 'text-surface-400 hover:text-red-500 hover:bg-red-500/5'}`
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  
                  <button
                    onClick={() => setShowPrompts(!showPrompts)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                      isDark 
                        ? 'text-surface-400 hover:text-brand-400 hover:bg-brand-500/10' 
                        : 'text-surface-500 hover:text-brand-600 hover:bg-brand-500/10'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm">{t('editor.prompts')}</span>
                  </button>
                </div>
                
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="px-6 py-3 bg-brand-500 text-white rounded-xl font-medium hover:bg-brand-600 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSaving ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  {t('editor.save')}
                </button>
              </motion.div>

              {/* Prompts in focus mode */}
              <AnimatePresence>
                {showPrompts && (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-2xl"
                  >
                    <div className={`backdrop-blur rounded-2xl p-4 border shadow-xl ${
                      isDark 
                        ? 'bg-surface-800/90 border-surface-700' 
                        : 'bg-white/95 border-surface-200'
                    }`}>
                      <p className={`text-sm mb-3 ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>{t('editor.needInspiration')}</p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {AI_PROMPTS.map((prompt, index) => (
                          <button
                            key={index}
                            onClick={() => insertPrompt(prompt)}
                            className={`text-sm px-4 py-2 rounded-full transition-colors ${
                              isDark 
                                ? 'bg-surface-700 hover:bg-surface-600 text-surface-300 hover:text-white' 
                                : 'bg-surface-100 hover:bg-surface-200 text-surface-700 hover:text-surface-900'
                            }`}
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Keyboard Shortcuts Modal */}
      <AnimatePresence>
        {showShortcuts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
            onClick={() => setShowShortcuts(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-surface-800 rounded-2xl p-6 max-w-md w-full shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
                  Keyboard Shortcuts
                </h3>
                <button
                  onClick={() => setShowShortcuts(false)}
                  className="p-1 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700"
                >
                  <X className="w-5 h-5 text-surface-500" />
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { key: 'Ctrl + S', desc: 'Save entry' },
                  { key: 'Ctrl + P', desc: 'Toggle AI prompts' },
                  { key: 'Escape', desc: 'Exit focus mode' },
                  { key: 'Enter', desc: 'Add tag' },
                ].map((shortcut) => (
                  <div key={shortcut.key} className="flex items-center justify-between p-3 bg-surface-50 dark:bg-surface-700/50 rounded-xl">
                    <span className="text-surface-700 dark:text-surface-300">{shortcut.desc}</span>
                    <kbd className="px-2 py-1 bg-white dark:bg-surface-600 rounded-lg text-sm font-mono text-surface-600 dark:text-surface-300 border border-surface-200 dark:border-surface-600">
                      {shortcut.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
