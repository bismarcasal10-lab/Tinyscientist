import React, { useState } from 'react';
import { VideoAnswer } from '../types';
import { useLanguage } from '../context/LanguageContext';
import {
  X,
  Play,
  Pause,
  Volume2,
  Captions,
  ShieldCheck,
  CheckCircle,
  FileText,
  UserCheck,
  Building,
  GraduationCap
} from 'lucide-react';

interface VideoPlayerModalProps {
  video: VideoAnswer | null;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ video, onClose }) => {
  const { language, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);

  if (!video) return null;

  const isEs = language === 'es';
  const qTitle = isEs && video.questionTitleEs ? video.questionTitleEs : video.questionTitle;
  const response = isEs && video.educationalResponseEs ? video.educationalResponseEs : video.educationalResponse;
  const transcript = isEs && video.transcriptEs ? video.transcriptEs : video.transcript;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-100 overflow-hidden my-8 max-h-[92vh] flex flex-col">
        {/* Top Header Bar */}
        <div className="bg-sky-700 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-sky-200 font-bold">
                College Scientist Answer
              </span>
              <h3 className="text-xl font-black">{qTitle}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-sky-200 hover:text-white hover:bg-sky-800 rounded-xl transition-colors"
            aria-label="Close video player modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-slate-800 font-sans">
          {/* Simulated Video Player */}
          <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800 group">
            {/* Background Graphic/Thumbnail */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent flex flex-col justify-between p-6">
              {/* Top Video Overlay Bar */}
              <div className="flex items-center justify-between text-white text-xs font-bold">
                <span className="bg-sky-600/90 backdrop-blur px-3 py-1 rounded-full">
                  Topic: {video.topic}
                </span>
                <span className="bg-slate-800/80 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1">
                  Duration: {video.videoDuration}
                </span>
              </div>

              {/* Center Play/Pause Control */}
              <div className="flex flex-col items-center justify-center my-auto">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-16 h-16 rounded-full bg-sky-500 hover:bg-sky-400 text-white flex items-center justify-center shadow-xl shadow-sky-500/30 transform group-hover:scale-110 transition-transform"
                >
                  {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
                </button>
                <p className="text-slate-300 text-xs font-semibold mt-3">
                  {isPlaying ? 'Playing Simulated Educational Video' : 'Click Play to Watch Lesson'}
                </p>
              </div>

              {/* Captions Overlay */}
              {showCaptions && (
                <div className="bg-slate-950/80 backdrop-blur p-3 rounded-xl border border-slate-700/80 text-white text-xs font-medium text-center leading-relaxed">
                  "{response.slice(0, 140)}..."
                </div>
              )}
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-2 right-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCaptions(!showCaptions)}
                className={`p-2 rounded-xl text-xs font-bold transition-all ${
                  showCaptions ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}
                title="Toggle Captions"
              >
                <Captions className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* College Mentor & Reviewer Verification Badge */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Volunteer Presenter */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 font-bold text-sm">
                {video.volunteerName.charAt(0)}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Approved College Mentor
                </span>
                <h4 className="text-sm font-bold text-slate-900">{video.volunteerName}</h4>
                <p className="text-xs text-slate-600">{video.volunteerMajor}</p>
                <p className="text-[11px] text-sky-700 font-semibold">{video.collegeName}</p>
              </div>
            </div>

            {/* Reviewer Verification */}
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-start gap-3">
              <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  Reviewed & Verified
                </span>
                <h4 className="text-sm font-bold text-emerald-950">{video.reviewerName}</h4>
                <p className="text-xs text-emerald-800">{video.reviewerRole}</p>
                <p className="text-[11px] text-emerald-700">Reviewed on {video.reviewedDate}</p>
              </div>
            </div>
          </div>

          {/* Educational Answer Text */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
              Educational Response
            </h4>
            <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-100 text-slate-800 text-sm leading-relaxed">
              {response}
            </div>
          </div>

          {/* Transcript Accordion */}
          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-sky-600" />
              Full Video Transcript
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed font-mono whitespace-pre-line bg-white p-3 rounded-xl border border-slate-200">
              {transcript}
            </p>
          </div>

          {/* Sources Used */}
          {video.sourcesUsed && video.sourcesUsed.length > 0 && (
            <div className="text-xs text-slate-500 space-y-1">
              <span className="font-bold text-slate-700">Sources & References:</span>
              <ul className="list-disc list-inside space-y-0.5 text-slate-600">
                {video.sourcesUsed.map((src, i) => (
                  <li key={i}>{src}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            {t('common.close')}
          </button>
        </div>
      </div>
    </div>
  );
};
