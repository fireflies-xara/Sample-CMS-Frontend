import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, 
  ChevronDown, ChevronUp, Film, Image as ImageIcon, Clock, Settings, RotateCcw 
} from 'lucide-react'
import { mockPlaylists, type Playlist, type PlaylistItem } from '../../data/mockPlaylists'
import { mockContent, type ContentItem } from '../../data/mockContent'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { useUIStore } from '../../store/ui.store'

type LoopMode = 'off' | 'all' | 'one'
type PlaybackState = 'playing' | 'paused' | 'stopped'

interface PlaybackQueue {
  items: PlaylistItem[]
  currentIndex: number
  isShuffled: boolean
  originalOrder: PlaylistItem[]
}

export const PlaylistPreviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToast } = useUIStore()
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  // Core playlist state
  const [playlist, setPlaylist] = useState<Playlist | null>(null)
  const [queue, setQueue] = useState<PlaybackQueue>({
    items: [],
    currentIndex: 0,
    isShuffled: false,
    originalOrder: []
  })

  // Playback controls
  const [playbackState, setPlaybackState] = useState<PlaybackState>('stopped')
  const [loopMode, setLoopMode] = useState<LoopMode>('off')
  const [autoAdvance, setAutoAdvance] = useState<boolean>(false)
  const [debugPanelOpen, setDebugPanelOpen] = useState<boolean>(false)
  const [playbackCompleted, setPlaybackCompleted] = useState<boolean>(false)

  // Load playlist data
  useEffect(() => {
    if (id) {
      const found = mockPlaylists.find(p => p.id === id)
      if (found) {
        setPlaylist(found)
        setQueue({
          items: [...found.items],
          currentIndex: 0,
          isShuffled: false,
          originalOrder: [...found.items]
        })
        setPlaybackCompleted(false)
      } else {
        navigate('/playlists')
      }
    }
  }, [id, navigate])

  // Video ended handler
  const handleVideoEnded = () => {
    if (loopMode === 'one') {
      // Loop current video
      if (videoRef.current) {
        videoRef.current.currentTime = 0
        videoRef.current.play()
      }
      return
    }

    // Move to next video
    if (queue.currentIndex >= queue.items.length - 1) {
      if (loopMode === 'all') {
        // Loop to start
        setQueue(prev => ({ ...prev, currentIndex: 0 }))
        addToast({
          type: 'info',
          title: 'Loop All Active - Restarting Playlist'
        })
      } else {
        // End of playlist
        setPlaybackState('stopped')
        setPlaybackCompleted(true)
        addToast({
          type: 'warning',
          title: 'Playback Completed'
        })
      }
    } else {
      // Move to next item
      setQueue(prev => ({ ...prev, currentIndex: prev.currentIndex + 1 }))
    }
  }

  // Auto-play when current index changes
  useEffect(() => {
    if (playbackState === 'playing' && !autoAdvance && videoRef.current) {
      videoRef.current.play()
    }
  }, [queue.currentIndex])

  // Auto advance timer
  useEffect(() => {
    if (autoAdvance && playbackState === 'playing') {
      intervalRef.current = setInterval(() => {
        handleVideoEnded() // Use the same logic as video ended
      }, 3000) // 3 seconds per item

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
      }
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [autoAdvance, playbackState, queue.currentIndex])

  // Helper functions
  const getContentById = (contentId: string): ContentItem | null => {
    return mockContent.find(c => c.id === contentId) || null
  }

  const getCurrentContent = (): ContentItem | null => {
    if (queue.items.length === 0) return null
    const currentItem = queue.items[queue.currentIndex]
    return currentItem ? getContentById(currentItem.contentId) : null
  }

  const getNextContent = (): ContentItem | null => {
    if (queue.items.length === 0) return null
    
    let nextIndex: number
    if (loopMode === 'one') {
      nextIndex = queue.currentIndex // Same item
    } else if (queue.currentIndex >= queue.items.length - 1) {
      if (loopMode === 'all') {
        nextIndex = 0 // Loop to start
      } else {
        return null // End of playlist
      }
    } else {
      nextIndex = queue.currentIndex + 1
    }
    
    const nextItem = queue.items[nextIndex]
    return nextItem ? getContentById(nextItem.contentId) : null
  }

  const getPreviousContent = (): ContentItem | null => {
    if (queue.items.length === 0) return null
    
    const prevIndex = queue.currentIndex > 0 ? queue.currentIndex - 1 : queue.items.length - 1
    const prevItem = queue.items[prevIndex]
    return prevItem ? getContentById(prevItem.contentId) : null
  }

  // Playback controls
  const handlePlay = () => {
    setPlaybackState('playing')
    setPlaybackCompleted(false)
    if (videoRef.current) {
      videoRef.current.play()
    }
    addToast({
      type: 'success',
      title: 'Playback Started'
    })
  }

  const handlePause = () => {
    setPlaybackState('paused')
    if (videoRef.current) {
      videoRef.current.pause()
    }
    addToast({
      type: 'info',
      title: 'Playback Paused'
    })
  }

  const handleRestart = () => {
    setQueue(prev => ({ ...prev, currentIndex: 0 }))
    setPlaybackState('stopped')
    setPlaybackCompleted(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
    addToast({
      type: 'info',
      title: 'Playlist Restarted'
    })
  }

  const handleNext = () => {
    if (queue.items.length === 0) return

    let nextIndex: number
    
    if (loopMode === 'one') {
      // Stay on current item
      addToast({
        type: 'info',
        title: 'Repeating Current Item'
      })
      return
    } else if (queue.currentIndex >= queue.items.length - 1) {
      if (loopMode === 'all') {
        nextIndex = 0 // Loop to start
        addToast({
          type: 'info',
          title: 'Looping to Start of Playlist'
        })
      } else {
        // End of playlist
        setPlaybackState('stopped')
        addToast({
          type: 'warning',
          title: 'End of Playlist Reached'
        })
        return
      }
    } else {
      nextIndex = queue.currentIndex + 1
    }

    setQueue(prev => ({ ...prev, currentIndex: nextIndex }))
  }

  const handlePrevious = () => {
    if (queue.items.length === 0) return

    const prevIndex = queue.currentIndex > 0 ? queue.currentIndex - 1 : queue.items.length - 1
    setQueue(prev => ({ ...prev, currentIndex: prevIndex }))
  }

  const toggleShuffle = () => {
    if (queue.items.length <= 1) return

    if (!queue.isShuffled) {
      // Enable shuffle
      const shuffledItems = [...queue.items]
      for (let i = shuffledItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]]
      }

      // Resequence shuffled items
      const resequencedItems = shuffledItems.map((item, index) => ({
        ...item,
        sequence: index + 1
      }))

      setQueue(prev => ({
        ...prev,
        items: resequencedItems,
        currentIndex: 0,
        isShuffled: true
      }))

      addToast({
        type: 'success',
        title: 'Shuffle Mode Enabled'
      })
    } else {
      // Disable shuffle - restore original order
      const restoredItems = queue.originalOrder.map((item, index) => ({
        ...item,
        sequence: index + 1
      }))

      setQueue(prev => ({
        ...prev,
        items: restoredItems,
        currentIndex: 0,
        isShuffled: false
      }))

      addToast({
        type: 'success',
        title: 'Shuffle Mode Disabled'
      })
    }
  }

  const toggleLoopMode = () => {
    let newLoopMode: LoopMode
    let toastMessage: string

    switch (loopMode) {
      case 'off':
        newLoopMode = 'all'
        toastMessage = 'Loop Mode: Entire Playlist'
        break
      case 'all':
        newLoopMode = 'one'
        toastMessage = 'Loop Mode: Repeat Current Item'
        break
      case 'one':
        newLoopMode = 'off'
        toastMessage = 'Loop Mode Disabled'
        break
      default:
        newLoopMode = 'off'
        toastMessage = 'Loop Mode Disabled'
    }

    setLoopMode(newLoopMode)
    addToast({
      type: 'info',
      title: toastMessage
    })
  }

  const currentContent = getCurrentContent()
  const nextContent = getNextContent()
  const previousContent = getPreviousContent()

  if (!playlist) {
    return (
      <PageWrapper title="Playlist Preview" subtitle="Loading...">
        <div className="flex items-center justify-center py-20">
          <p className="text-gray-500">Loading playlist...</p>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper
      title="Playlist Preview"
      subtitle={`Testing: ${playlist.name}`}
      action={
        <Button variant="secondary" onClick={() => navigate('/playlists')} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Playlists
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Playlist Information */}
        <Card title="Playlist Information">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Playlist Name</p>
              <p className="text-sm font-medium text-gray-200 mt-1">{playlist.name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Playback Mode</p>
              <p className="text-sm font-medium text-gray-200 mt-1">
                {queue.isShuffled ? 'Shuffle Enabled' : 'Sequential'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Loop Mode</p>
              <p className="text-sm font-medium text-gray-200 mt-1 capitalize">{loopMode}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Total Content</p>
              <p className="text-sm font-medium text-gray-200 mt-1">{queue.items.length} items</p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Preview Area */}
          <div className="lg:col-span-2">
            <Card title="Video Preview Area">
              <div className="space-y-4">
                {/* 16:9 Player Area */}
                <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
                  {currentContent ? (
                    <>
                      {/* Video Element for actual playback */}
                      {currentContent.contentType === 'VIDEO' && currentContent.thumbnailUrl && currentContent.thumbnailUrl.startsWith('data:') ? (
                        <video
                          ref={videoRef}
                          className="w-full h-full object-contain"
                          onEnded={handleVideoEnded}
                          muted
                          preload="metadata"
                        >
                          {/* For demo purposes, we'll use a placeholder video since we only have thumbnails */}
                          <source src="" type="video/mp4" />
                        </video>
                      ) : currentContent.thumbnailUrl ? (
                        <img 
                          src={currentContent.thumbnailUrl} 
                          alt={currentContent.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-gray-500 h-full">
                          {currentContent.contentType === 'VIDEO' ? (
                            <Film className="w-16 h-16 mb-2" />
                          ) : (
                            <ImageIcon className="w-16 h-16 mb-2" />
                          )}
                          <p className="text-sm">No Preview Available</p>
                        </div>
                      )}
                      
                      {/* Playback State Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/50 backdrop-blur-sm rounded-full p-4 opacity-80">
                          {playbackState === 'playing' ? (
                            <Pause className="w-8 h-8 text-white" />
                          ) : playbackCompleted ? (
                            <RotateCcw className="w-8 h-8 text-white" />
                          ) : (
                            <Play className="w-8 h-8 text-white ml-1" />
                          )}
                        </div>
                      </div>

                      {/* Status Badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        {queue.isShuffled && (
                          <Badge color="purple" size="sm">Shuffle ON</Badge>
                        )}
                        {loopMode === 'all' && (
                          <Badge color="blue" size="sm">Loop All Active</Badge>
                        )}
                        {loopMode === 'one' && (
                          <Badge color="green" size="sm">Loop 1</Badge>
                        )}
                        {playbackCompleted && (
                          <Badge color="yellow" size="sm">Playback Completed</Badge>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full">
                      <Film className="w-16 h-16 mx-auto mb-2" />
                      <p>No Content Selected</p>
                    </div>
                  )}
                </div>

                {/* Now Playing Info */}
                {currentContent && (
                  <div className="flex items-center gap-3 p-3 bg-dark-600/50 rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-200">Now Playing:</p>
                      <p className="text-lg font-bold text-white">{currentContent.name}</p>
                      <p className="text-sm text-gray-400">
                        {queue.currentIndex + 1} of {queue.items.length}
                        {currentContent.duration && (
                          <span className="ml-2 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {currentContent.duration}s
                          </span>
                        )}
                      </p>
                    </div>
                    <Badge 
                      color={currentContent.contentType === 'VIDEO' ? 'purple' : 'blue'} 
                      size="sm"
                    >
                      {currentContent.contentType}
                    </Badge>
                  </div>
                )}
              </div>
            </Card>

            {/* Test Controls */}
            <Card title="Test Controls" className="mt-6">
              <div className="flex items-center justify-center gap-3">
                {/* Previous */}
                <button
                  onClick={handlePrevious}
                  disabled={queue.items.length === 0}
                  className="p-2 rounded-lg bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Previous"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                {/* Play/Pause */}
                <button
                  onClick={playbackState === 'playing' ? handlePause : handlePlay}
                  disabled={queue.items.length === 0}
                  className="p-3 rounded-lg bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title={playbackState === 'playing' ? 'Pause' : 'Play'}
                >
                  {playbackState === 'playing' ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </button>

                {/* Next */}
                <button
                  onClick={handleNext}
                  disabled={queue.items.length === 0}
                  className="p-2 rounded-lg bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Next"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                {/* Restart */}
                <button
                  onClick={handleRestart}
                  disabled={queue.items.length === 0}
                  className="p-2 rounded-lg bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Restart Playlist"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </Card>

            {/* Main Playback Controls */}
            <Card title="Playback Controls" className="mt-6">
              <div className="flex items-center justify-center gap-4">
                {/* Previous */}
                <button
                  onClick={handlePrevious}
                  disabled={queue.items.length === 0}
                  className="p-3 rounded-full bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                {/* Play/Pause */}
                <button
                  onClick={playbackState === 'playing' ? handlePause : handlePlay}
                  disabled={queue.items.length === 0}
                  className="p-4 rounded-full bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {playbackState === 'playing' ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 ml-0.5" />
                  )}
                </button>

                {/* Next */}
                <button
                  onClick={handleNext}
                  disabled={queue.items.length === 0}
                  className="p-3 rounded-full bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>

                {/* Shuffle */}
                <button
                  onClick={toggleShuffle}
                  disabled={queue.items.length <= 1}
                  className={`p-3 rounded-full transition-colors ${
                    queue.isShuffled
                      ? 'bg-brand-500/20 text-brand-400 hover:bg-brand-500/30'
                      : 'bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <Shuffle className="w-5 h-5" />
                </button>

                {/* Loop */}
                <button
                  onClick={toggleLoopMode}
                  className={`relative p-3 rounded-full transition-colors ${
                    loopMode !== 'off'
                      ? 'bg-brand-500/20 text-brand-400 hover:bg-brand-500/30'
                      : 'bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500'
                  }`}
                >
                  <Repeat className="w-5 h-5" />
                  {loopMode === 'one' && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      1
                    </span>
                  )}
                </button>
              </div>

              {/* Auto Advance Toggle */}
              <div className="mt-4 pt-4 border-t border-dark-500/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">Auto Advance</p>
                      <p className="text-xs text-gray-500">Automatically advance every 3 seconds</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={autoAdvance} 
                        onChange={(e) => setAutoAdvance(e.target.checked)}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-dark-500 peer-checked:bg-brand-500 rounded-full peer after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">Simulate Video End</p>
                      <p className="text-xs text-gray-500">Test loop and advance behavior</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={handleVideoEnded}
                      disabled={playbackState !== 'playing'}
                    >
                      End Video
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Playlist Queue */}
          <div>
            <Card title="Playlist Queue" subtitle={`${queue.items.length} items`}>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {queue.items.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <p>No items in queue</p>
                  </div>
                ) : (
                  queue.items.map((item, index) => {
                    const content = getContentById(item.contentId)
                    if (!content) return null

                    const isCurrent = index === queue.currentIndex

                    return (
                      <div
                        key={item.id}
                        className={`p-3 rounded-lg border transition-all ${
                          isCurrent
                            ? 'border-brand-500 bg-brand-500/10'
                            : 'border-dark-400 bg-dark-600/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-mono w-6 text-center ${
                            isCurrent ? 'text-brand-400 font-bold' : 'text-gray-500'
                          }`}>
                            {item.sequence}
                          </span>
                          
                          {content.thumbnailUrl ? (
                            <img src={content.thumbnailUrl} alt="" className="w-8 h-6 rounded object-cover" />
                          ) : (
                            <div className={`w-8 h-6 rounded flex items-center justify-center ${
                              content.contentType === 'VIDEO' ? 'bg-purple-500/10' : 'bg-blue-500/10'
                            }`}>
                              {content.contentType === 'VIDEO' ? 
                                <Film className="w-2 h-2 text-purple-400" /> : 
                                <ImageIcon className="w-2 h-2 text-blue-400" />
                              }
                            </div>
                          )}
                          
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs font-medium truncate ${
                              isCurrent ? 'text-white' : 'text-gray-200'
                            }`}>
                              {content.name}
                            </p>
                            {content.duration && (
                              <p className="text-[10px] text-gray-500">
                                {content.duration}s
                              </p>
                            )}
                          </div>

                          {isCurrent && (
                            <div className="text-brand-400">
                              {playbackState === 'playing' ? (
                                <Pause className="w-3 h-3" />
                              ) : (
                                <Play className="w-3 h-3" />
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Debug Info Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Debug Info">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Current Video</p>
                <p className="text-gray-200 mt-1">{currentContent?.name || 'None'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Current Index</p>
                <p className="text-gray-200 mt-1">{queue.currentIndex}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Shuffle State</p>
                <p className="text-gray-200 mt-1">{queue.isShuffled ? 'Enabled' : 'Disabled'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Loop Mode</p>
                <p className="text-gray-200 mt-1 capitalize">{loopMode}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Next Video</p>
                <p className="text-gray-200 mt-1">{nextContent?.name || 'End of Playlist'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Playback Status</p>
                <p className="text-gray-200 mt-1 capitalize">
                  {playbackCompleted ? 'Completed' : playbackState}
                </p>
              </div>
            </div>
          </Card>

          <Card title="Playback Behavior">
            <div className="space-y-3 text-sm">
              {queue.isShuffled ? (
                <div className="flex items-center gap-2">
                  <Badge color="purple" size="sm">Shuffle Mode</Badge>
                  <p className="text-gray-300">Playing in randomized order</p>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Badge color="gray" size="sm">Sequential Mode</Badge>
                  <p className="text-gray-300">Playing in original order</p>
                </div>
              )}
              
              {loopMode === 'off' && (
                <div className="flex items-center gap-2">
                  <Badge color="gray" size="sm">Loop Off</Badge>
                  <p className="text-gray-300">Stops at end of playlist</p>
                </div>
              )}
              
              {loopMode === 'all' && (
                <div className="flex items-center gap-2">
                  <Badge color="blue" size="sm">Loop All</Badge>
                  <p className="text-gray-300">Restarts from beginning when finished</p>
                </div>
              )}
              
              {loopMode === 'one' && (
                <div className="flex items-center gap-2">
                  <Badge color="green" size="sm">Loop One</Badge>
                  <p className="text-gray-300">Repeats current video forever</p>
                </div>
              )}

              {playbackCompleted && (
                <div className="flex items-center gap-2">
                  <Badge color="yellow" size="sm">Completed</Badge>
                  <p className="text-gray-300">Playlist has finished playing</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Advanced Debug Panel */}
        <Card 
          title="Advanced Debug" 
          action={
            <button
              onClick={() => setDebugPanelOpen(!debugPanelOpen)}
              className="p-1 rounded text-gray-500 hover:text-gray-300"
            >
              {debugPanelOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          }
        >
          {debugPanelOpen && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Current Content ID</p>
                <p className="text-gray-200 mt-1 font-mono text-xs">
                  {currentContent?.id || 'None'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Queue Length</p>
                <p className="text-gray-200 mt-1">{queue.items.length}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Previous Content</p>
                <p className="text-gray-200 mt-1">{previousContent?.name || 'None'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Auto Advance</p>
                <p className="text-gray-200 mt-1">{autoAdvance ? 'Enabled' : 'Disabled'}</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </PageWrapper>
  )
}