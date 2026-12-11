import React from 'react'
import './videoplay.css'

const VideoPlayer = ({ playState, setPlayState }) => {
  React.useEffect(() => {
    if (!playState) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setPlayState(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [playState, setPlayState])

  if (!playState) return null

  return (
    <div
      className="video-player-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Classroom video"
      onClick={(event) => {
        if (event.target === event.currentTarget) setPlayState(false)
      }}
    >
      <button
        type="button"
        className="video-player-close"
        aria-label="Close video"
        onClick={() => setPlayState(false)}
      >
        Close
      </button>
      <video
        src="https://cdn.pixabay.com/video/2024/06/06/215470_large.mp4"
        controls
        autoPlay
        playsInline
      />
    </div>
  )
}

export default VideoPlayer