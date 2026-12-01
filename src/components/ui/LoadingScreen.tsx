
import React, { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';

/* =========================================
   GITHUB PROFILE CONFIGURATION
========================================= */

const GITHUB_USERNAME = 'FunnyL00L';

const GITHUB_PROFILE_URL =
  `https://github.com/${GITHUB_USERNAME}`;

const BRAND_NAME = 'BRAMANDA WEB DEV';

const TECHNOLOGIES = [
  'APP DEV',
  'AR',
  'VR',
  'XR',
  'WebXR',
];

/* =========================================
   COMPONENT PROPS
========================================= */

interface LoadingScreenProps {
  progress: number;
  statusText?: string;
  onRetry?: () => void;
}

/* =========================================
   LOADING SCREEN COMPONENT
========================================= */

export const LoadingScreen: React.FC<
  LoadingScreenProps
> = ({
  progress,
  statusText,
  onRetry,
}) => {

  /* Progress Validation */

  const currentProgress = Number.isFinite(progress)
    ? Math.min(100, Math.max(0, Math.round(progress)))
    : 0;

  const isCompleted = currentProgress >= 100;

  /* =========================================
     DYNAMIC GITHUB PROFILE IMAGE
  ========================================= */

  const [avatarUrl, setAvatarUrl] = useState(
    () =>
      `${GITHUB_PROFILE_URL}.png?size=256&t=${Date.now()}`
  );

  const [imageError, setImageError] = useState(false);

  const [imageLoaded, setImageLoaded] = useState(false);

  const handleRetry = () => {
    setImageError(false);
    setImageLoaded(false);

    setAvatarUrl(
      `${GITHUB_PROFILE_URL}.png?size=256&t=${Date.now()}`
    );

    onRetry?.();
  };

  /* Dynamic Status Message */

  const getStatusMessage = () => {
    if (statusText) return statusText;

    if (currentProgress >= 100) {
      return 'System ready.';
    }

    if (currentProgress >= 80) {
      return 'Preparing digital experience...';
    }

    if (currentProgress >= 60) {
      return 'Synchronizing application data...';
    }

    if (currentProgress >= 40) {
      return 'Loading digital resources...';
    }

    if (currentProgress >= 20) {
      return 'Initializing application...';
    }

    return 'Connecting to system...';
  };

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-[#050507]/95
        backdrop-blur-2xl
        px-4 py-8
        select-none
        transition-opacity duration-300
        overflow-y-auto
      "
    >

      {/* =====================================
          AMBIENT BACKGROUND
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          absolute
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-80 h-80
          bg-purple-600/15
          rounded-full
          blur-[100px]
          pointer-events-none
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-72 h-72
          bg-cyan-500/10
          rounded-full
          blur-[80px]
          pointer-events-none
        "
      />

      {/* =====================================
          MAIN LOADING CARD
      ===================================== */}

      <div
        className="
          relative
          w-full max-w-sm
          bg-[#0d0d12]/90
          border border-purple-500/25
          rounded-3xl
          p-6 sm:p-8
          shadow-[0_0_60px_rgba(168,85,247,0.12)]
          backdrop-blur-md
          flex flex-col items-center
          text-center
          overflow-hidden
        "
      >

        {/* Top Gradient Line */}

        <div
          aria-hidden="true"
          className="
            absolute top-0 left-0 right-0
            h-[2px]
            bg-gradient-to-r
            from-transparent
            via-purple-500
            to-cyan-400
          "
        />

        {/* ===================================
            GITHUB PROFILE PHOTO
        =================================== */}

        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Gede Bramanda GitHub Profile"
          className="relative mb-5 group"
        >

          {/* Avatar Glow */}

          <div
            aria-hidden="true"
            className="
              absolute -inset-2
              rounded-full
              bg-gradient-to-r
              from-purple-500
              to-cyan-400
              opacity-25
              blur-xl
              motion-safe:animate-pulse
              group-hover:opacity-50
              transition-opacity
            "
          />

          {/* Gradient Avatar Border */}

          <div
            className="
              relative
              w-24 h-24
              rounded-full
              bg-gradient-to-br
              from-purple-500
              via-purple-300
              to-cyan-400
              p-[2px]
              shadow-lg
              shadow-purple-500/20
              transition-transform
              duration-300
              group-hover:scale-105
            "
          >

            <div
              className="
                relative
                w-full h-full
                rounded-full
                bg-[#0d0d12]
                overflow-hidden
                flex items-center
                justify-center
              "
            >

              {/* Fallback Initials */}

              {(!imageLoaded || imageError) && (
                <span
                  className="
                    absolute inset-0
                    flex items-center
                    justify-center
                    font-mono
                    text-2xl
                    font-extrabold
                    text-purple-300
                  "
                >
                  GB
                </span>
              )}

              {/* Dynamic Github Avatar */}

              {!imageError && (
                <img
                  src={avatarUrl}
                  alt="Gede Bramanda - Software Engineer"
                  width={96}
                  height={96}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`
                    absolute inset-0
                    w-full h-full
                    object-cover
                    rounded-full
                    transition-opacity
                    duration-500
                    ${
                      imageLoaded
                        ? 'opacity-100'
                        : 'opacity-0'
                    }
                  `}
                />
              )}

            </div>

          </div>

        </a>

        {/* ===================================
            BRAND IDENTITY
        =================================== */}

        <h2
          className="
            text-xl
            sm:text-2xl
            font-extrabold
            tracking-tight
            text-white
            font-mono
          "
        >
          {BRAND_NAME}
        </h2>

        <p
          className="
            mt-2
            text-[10px]
            text-purple-300
            font-mono
            tracking-widest
            uppercase
          "
        >
          Software & Immersive Technology
        </p>

        <p
          className="
            mt-2
            text-xs
            text-zinc-400
          "
        >
          Gede Bramanda
        </p>

        {/* ===================================
            TECHNOLOGY SPECIALIZATION
        =================================== */}

        <div
          className="
            flex flex-wrap
            items-center justify-center
            gap-1.5
            mt-5 mb-7
          "
        >

          {TECHNOLOGIES.map((technology) => (
            <span
              key={technology}
              className="
                px-2 py-1
                rounded-md
                bg-purple-500/5
                border border-purple-500/20
                text-[9px]
                font-mono
                font-medium
                text-purple-200
              "
            >
              {technology}
            </span>
          ))}

        </div>

        {/* ===================================
            PROGRESS INDICATOR
        =================================== */}

        <div className="w-full space-y-3">

          {/* Progress Information */}

          <div
            className="
              flex items-center justify-between
              text-xs font-mono
            "
          >

            <span
              className="
                text-zinc-400
                font-medium
                uppercase
                tracking-wider
                text-[10px]
              "
            >
              {isCompleted
                ? 'SYSTEM READY'
                : 'INITIALIZING SYSTEM'}
            </span>

            <span
              className={`
                font-extrabold
                text-sm
                tabular-nums
                ${
                  isCompleted
                    ? 'text-emerald-400'
                    : 'text-purple-300'
                }
              `}
            >
              {currentProgress}%
            </span>

          </div>

          {/* Progress Track */}

          <div
            role="progressbar"
            aria-label="Application loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={currentProgress}
            className="
              relative
              w-full h-2.5
              bg-zinc-900/90
              rounded-full
              p-0.5
              border border-purple-500/20
              overflow-hidden
            "
          >

            {/* Progress Fill */}

            <div
              style={{
                width: `${currentProgress}%`,
              }}
              className={`
                relative
                h-full
                rounded-full
                overflow-hidden
                transition-all
                duration-300
                ease-out
                motion-reduce:transition-none
                ${
                  isCompleted
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-400'
                    : 'bg-gradient-to-r from-purple-600 via-purple-400 to-cyan-400'
                }
              `}
            >

              {!isCompleted && (
                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-gradient-to-r
                    from-transparent
                    via-white/25
                    to-transparent
                    motion-safe:animate-pulse
                  "
                />
              )}

            </div>

          </div>

          {/* =================================
              LOADING STATUS
          ================================= */}

          <div
            role="status"
            aria-live="polite"
            className="
              flex items-center justify-center
              gap-2
              pt-1
              text-[11px]
              font-mono
              text-zinc-400
            "
          >

            {isCompleted ? (
              <CheckCircle2
                aria-hidden="true"
                className="
                  w-3.5 h-3.5
                  text-emerald-400
                "
              />
            ) : (
              <RefreshCw
                aria-hidden="true"
                className="
                  w-3 h-3
                  text-cyan-400
                  motion-safe:animate-spin
                "
              />
            )}

            <span>{getStatusMessage()}</span>

          </div>

        </div>

        {/* ===================================
            RETRY BUTTON
        =================================== */}

        {onRetry && !isCompleted && (
          <button
            type="button"
            onClick={handleRetry}
            className="
              mt-5
              px-4 py-2
              rounded-lg
              bg-zinc-900
              hover:bg-zinc-800
              border border-zinc-700
              hover:border-purple-500/50
              text-[10px]
              font-mono
              text-zinc-300
              transition-colors
            "
          >
            Retry Connection
          </button>
        )}

        {/* ===================================
            BRAND FOOTER
        =================================== */}

        <div
          className="
            w-full
            mt-7 pt-4
            border-t border-white/5
          "
        >

          <p
            className="
              text-[10px]
              text-zinc-500
              font-mono
              tracking-wide
            "
          >
            Building Software.
          </p>

          <p
            className="
              mt-1
              text-[10px]
              text-zinc-500
              font-mono
              tracking-wide
            "
          >
            Creating Experiences.
          </p>

        </div>

      </div>

    </div>
  );
};
