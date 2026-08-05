import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, Video, Film, Eye } from 'lucide-react';
import { ProductConfig } from '../types';

interface VideoSectionProps {
  videoUrl: string;
  posterUrl: string;
  onScrollToOrder: () => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ videoUrl, posterUrl, onScrollToOrder }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeTab, setActiveTab] = useState<'showcase' | 'fabric' | 'model'>('showcase');

  const videoRef = React.useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="py-8 sm:py-12 bg-white text-[#111111] border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#800000] bg-gray-50 px-3 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1 h-3 bg-[#800000]"></span>
            লাইভ ভিডিও রিভিউ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            ভিডিওতে দেখুন আসল পণ্যের উজ্জ্বলতা ও কাজ
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            কোনো প্রকার ফিল্টার ছাড়া আমাদের রিয়েল প্রোডাক্টের অরিজিনাল ভিডিও শ্যুট
          </p>
        </div>

        {/* Video Mode Selection Tabs */}
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setActiveTab('showcase')}
            className={`px-3 py-1.5 rounded-xs text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 border ${
              activeTab === 'showcase'
                ? 'bg-[#800000] text-white border-[#800000]'
                : 'bg-white text-stone-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            প্রোডাক্ট ভিডিও
          </button>
          <button
            onClick={() => setActiveTab('fabric')}
            className={`px-3 py-1.5 rounded-xs text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 border ${
              activeTab === 'fabric'
                ? 'bg-[#800000] text-white border-[#800000]'
                : 'bg-white text-stone-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            ফ্যাব্রিক ক্লোজ-আপ
          </button>
          <button
            onClick={() => setActiveTab('model')}
            className={`px-3 py-1.5 rounded-xs text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 border ${
              activeTab === 'model'
                ? 'bg-[#800000] text-white border-[#800000]'
                : 'bg-white text-stone-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            মডেল আউটফিট শুট
          </button>
        </div>

        {/* Video Player Box */}
        <div className="relative max-w-3xl mx-auto rounded-xs overflow-hidden border border-gray-200 shadow-lg bg-black aspect-16/9 group">
          <video
            ref={videoRef}
            src={videoUrl}
            poster={posterUrl}
            className="w-full h-full object-cover"
            loop
            playsInline
            muted={isMuted}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          {/* Overlay Controls */}
          <div
            className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity ${
              isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'
            }`}
            onClick={togglePlay}
          >
            <button
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#800000] text-white flex items-center justify-center border-2 border-white shadow-xl transform group-hover:scale-105 transition duration-300"
              aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 fill-white" />
              ) : (
                <Play className="w-8 h-8 fill-white ml-1" />
              )}
            </button>
          </div>

          {/* Mute/Unmute Toggle */}
          <button
            onClick={toggleMute}
            className="absolute bottom-4 right-4 bg-black/70 text-white p-2.5 rounded-full border border-white/20 shadow-md transition hover:bg-black"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Video Badge */}
          <div className="absolute top-4 left-4 bg-[#800000] text-white text-[10px] uppercase tracking-wider px-3 py-1 rounded-xs font-bold border border-white/20 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>HD 1080p Real Video</span>
          </div>
        </div>

        {/* Video CTA */}
        <div className="text-center pt-2">
          <button
            onClick={onScrollToOrder}
            className="inline-flex items-center gap-2 bg-[#800000] hover:bg-[#600000] text-white font-bold text-sm uppercase tracking-widest px-8 py-3.5 rounded-xs shadow-md shadow-[#800000]/20 transition active:scale-95"
          >
            <span>পছন্দ হয়েছে? এখনই অর্ডার করুন</span>
          </button>
        </div>

      </div>
    </section>
  );
};
