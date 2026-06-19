import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, GripVertical, X, Film, Image as ImageIcon, Clock, Save, Shuffle, Repeat, Play } from 'lucide-react'
import { mockPlaylists, generatePlaylistItemId, generatePlaylistId, type Playlist, type PlaylistItem } from '../../data/mockPlaylists'
import { mockContent, type ContentItem } from '../../data/mockContent'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { useUIStore } from '../../store/ui.store'

interface DragItem {
  type: string
  index: number
  id: string
}

type LoopMode = 'off' | 'all' | 'one'

export const PlaylistDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToast } = useUIStore()
  const isCreateMode = id === 'create'
  
  const [playlist, setPlaylist] = useState<Playlist | null>(null)
  const [playlistName, setPlaylistName] = useState('')
  const [playlistDescription, setPlaylistDescription] = useState('')
  const [playlistItems, setPlaylistItems] = useState<PlaylistItem[]>([])
  const [availableContent] = useState<ContentItem[]>(mockContent)
  const [draggedItem, setDraggedItem] = useState<number | null>(null)
  const [draggedOver, setDraggedOver] = useState<number | null>(null)
  
  // Playback control states
  const [isShuffleEnabled, setIsShuffleEnabled] = useState<boolean>(false)
  const [originalPlaylistOrder, setOriginalPlaylistOrder] = useState<PlaylistItem[]>([])
  const [loopMode, setLoopMode] = useState<LoopMode>('off')

  useEffect(() => {
    if (isCreateMode) {
      setPlaylistName('')
      setPlaylistDescription('')
      setPlaylistItems([])
      setOriginalPlaylistOrder([])
      setIsShuffleEnabled(false)
      setLoopMode('off')
    } else if (id) {
      const found = mockPlaylists.find(p => p.id === id)
      if (found) {
        setPlaylist(found)
        setPlaylistName(found.name)
        setPlaylistDescription(found.description)
        setPlaylistItems([...found.items])
        setOriginalPlaylistOrder([...found.items])
        setIsShuffleEnabled(false)
        setLoopMode('off')
      } else {
        navigate('/playlists')
      }
    }
  }, [id, isCreateMode, navigate])

  const getContentById = (contentId: string): ContentItem | null => {
    return availableContent.find(c => c.id === contentId) || null
  }

  const getContentInPlaylist = (): Set<string> => {
    return new Set(playlistItems.map(item => item.contentId))
  }

  const addContentToPlaylist = (content: ContentItem) => {
    const inPlaylist = getContentInPlaylist()
    if (inPlaylist.has(content.id)) return

    const newItem: PlaylistItem = {
      id: generatePlaylistItemId(),
      contentId: content.id,
      sequence: playlistItems.length + 1,
      addedAt: new Date().toISOString()
    }
    
    const newItems = [...playlistItems, newItem]
    setPlaylistItems(newItems)
    
    // Update original order if shuffle is off, or add to original order if shuffle is on
    if (!isShuffleEnabled) {
      setOriginalPlaylistOrder(newItems)
    } else {
      setOriginalPlaylistOrder(prev => [...prev, newItem])
    }
  }

  const removeContentFromPlaylist = (itemId: string) => {
    const newItems = playlistItems.filter(item => item.id !== itemId)
    // Resequence items
    const resequenced = newItems.map((item, index) => ({
      ...item,
      sequence: index + 1
    }))
    setPlaylistItems(resequenced)
    
    // Also remove from original order
    const newOriginalOrder = originalPlaylistOrder.filter(item => item.id !== itemId)
    const resequencedOriginal = newOriginalOrder.map((item, index) => ({
      ...item,
      sequence: index + 1
    }))
    setOriginalPlaylistOrder(resequencedOriginal)
  }

  const toggleShuffleMode = () => {
    if (playlistItems.length <= 1) return

    if (!isShuffleEnabled) {
      // Turn ON shuffle mode
      // Save current order as original if not already saved
      if (originalPlaylistOrder.length === 0) {
        setOriginalPlaylistOrder([...playlistItems])
      }

      // Shuffle the current playlist
      const shuffledItems = [...playlistItems]
      for (let i = shuffledItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]]
      }

      // Resequence the shuffled items
      const resequencedItems = shuffledItems.map((item, index) => ({
        ...item,
        sequence: index + 1
      }))

      setPlaylistItems(resequencedItems)
      setIsShuffleEnabled(true)
      
      addToast({
        type: 'success',
        title: 'Shuffle Mode Enabled'
      })
    } else {
      // Turn OFF shuffle mode - restore original order
      const restoredItems = originalPlaylistOrder.map((item, index) => ({
        ...item,
        sequence: index + 1
      }))
      
      setPlaylistItems(restoredItems)
      setIsShuffleEnabled(false)
      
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

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    setDraggedItem(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
    setDraggedOver(null)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDraggedOver(index)
  }

  const handleDragLeave = () => {
    setDraggedOver(null)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, dropIndex: number) => {
    e.preventDefault()
    
    if (draggedItem === null) return
    
    const newItems = [...playlistItems]
    const draggedItemData = newItems[draggedItem]
    
    // Remove dragged item
    newItems.splice(draggedItem, 1)
    
    // Insert at new position
    const insertIndex = draggedItem < dropIndex ? dropIndex - 1 : dropIndex
    newItems.splice(insertIndex, 0, draggedItemData)
    
    // Resequence all items
    const resequenced = newItems.map((item, index) => ({
      ...item,
      sequence: index + 1
    }))
    
    setPlaylistItems(resequenced)
    setDraggedItem(null)
    setDraggedOver(null)
    
    // If shuffle is enabled, disable it since user manually reordered
    if (isShuffleEnabled) {
      setIsShuffleEnabled(false)
      setOriginalPlaylistOrder(resequenced)
      addToast({
        type: 'info',
        title: 'Shuffle Mode Disabled - Manual reorder detected'
      })
    } else {
      // Update original order if shuffle is off
      setOriginalPlaylistOrder(resequenced)
    }
  }

  const handleSave = () => {
    if (!playlistName.trim()) return

    if (isCreateMode) {
      // Create new playlist
      const newPlaylist: Playlist = {
        id: generatePlaylistId(),
        name: playlistName,
        description: playlistDescription,
        items: playlistItems,
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      mockPlaylists.unshift(newPlaylist)
    } else if (playlist) {
      // Update existing playlist
      const index = mockPlaylists.findIndex(p => p.id === playlist.id)
      if (index !== -1) {
        mockPlaylists[index] = {
          ...playlist,
          name: playlistName,
          description: playlistDescription,
          items: playlistItems,
          updatedAt: new Date().toISOString()
        }
      }
    }
    
    navigate('/playlists')
  }

  const getTotalDuration = (): number => {
    return playlistItems.reduce((total, item) => {
      const content = getContentById(item.contentId)
      return total + (content?.duration || 0)
    }, 0)
  }

  const contentInPlaylist = getContentInPlaylist()

  return (
    <PageWrapper
      title={isCreateMode ? 'Create Playlist' : `Edit: ${playlistName}`}
      subtitle={`${playlistItems.length} items • ${getTotalDuration()}s total`}
      action={
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/playlists')} leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back
          </Button>
          {!isCreateMode && playlistItems.length > 0 && (
            <Button variant="outline" onClick={() => navigate(`/playlists/${id}/preview`)} leftIcon={<Play className="w-4 h-4" />}>
              Preview
            </Button>
          )}
          <Button onClick={handleSave} leftIcon={<Save className="w-4 h-4" />}>
            {isCreateMode ? 'Create' : 'Save'}
          </Button>
        </div>
      }
    >
      {/* Playlist Details */}
      <Card title="Playlist Information" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Playlist Name"
            value={playlistName}
            onChange={(e) => setPlaylistName(e.target.value)}
            placeholder="Enter playlist name..."
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">Description</label>
            <textarea
              value={playlistDescription}
              onChange={(e) => setPlaylistDescription(e.target.value)}
              placeholder="Enter playlist description..."
              rows={2}
              className="w-full rounded-lg border border-dark-400 bg-dark-600 text-gray-100 placeholder-gray-500 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Available Content */}
        <Card title="Available Content" subtitle="Click to add content to playlist">
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {availableContent.map((content) => (
              <div
                key={content.id}
                onClick={() => addContentToPlaylist(content)}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  contentInPlaylist.has(content.id)
                    ? 'border-gray-600 bg-dark-600/30 opacity-50 cursor-not-allowed'
                    : 'border-dark-400 bg-dark-600/50 hover:border-brand-500/50 hover:bg-brand-500/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  {content.thumbnailUrl ? (
                    <img src={content.thumbnailUrl} alt="" className="w-12 h-8 rounded object-cover" />
                  ) : (
                    <div className={`w-12 h-8 rounded flex items-center justify-center ${
                      content.contentType === 'VIDEO' ? 'bg-purple-500/10' : 'bg-blue-500/10'
                    }`}>
                      {content.contentType === 'VIDEO' ? 
                        <Film className="w-3 h-3 text-purple-400" /> : 
                        <ImageIcon className="w-3 h-3 text-blue-400" />
                      }
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-200 truncate">{content.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge color={content.contentType === 'VIDEO' ? 'purple' : 'blue'} size="sm">
                        {content.contentType}
                      </Badge>
                      {content.duration && (
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {content.duration}s
                        </span>
                      )}
                    </div>
                  </div>
                  {contentInPlaylist.has(content.id) && (
                    <span className="text-xs text-gray-500 bg-dark-500 px-2 py-1 rounded">Added</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Playlist Items */}
        <Card 
          title="Playlist Items" 
          subtitle="Drag to reorder"
          action={
            playlistItems.length > 0 && (
              <div className="flex items-center gap-2">
                {/* Shuffle Toggle */}
                <button
                  onClick={toggleShuffleMode}
                  disabled={playlistItems.length <= 1}
                  className={`p-2 rounded-lg transition-all ${
                    playlistItems.length <= 1 
                      ? 'text-gray-600 cursor-not-allowed' 
                      : isShuffleEnabled
                        ? 'text-brand-400 bg-brand-500/20 shadow-lg shadow-brand-500/20 hover:bg-brand-500/30'
                        : 'text-gray-500 hover:text-brand-400 hover:bg-brand-500/10'
                  }`}
                  title={isShuffleEnabled ? 'Disable Shuffle' : 'Enable Shuffle'}
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                {/* Loop Toggle */}
                <button
                  onClick={toggleLoopMode}
                  className={`relative p-2 rounded-lg transition-all ${
                    loopMode !== 'off'
                      ? 'text-brand-400 bg-brand-500/20 shadow-lg shadow-brand-500/20 hover:bg-brand-500/30'
                      : 'text-gray-500 hover:text-brand-400 hover:bg-brand-500/10'
                  }`}
                  title={
                    loopMode === 'off' 
                      ? 'Enable Loop' 
                      : loopMode === 'all' 
                        ? 'Loop Entire Playlist' 
                        : 'Repeat Current Item'
                  }
                >
                  <Repeat className="w-4 h-4" />
                  {loopMode === 'one' && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                      1
                    </span>
                  )}
                </button>
              </div>
            )
          }
        >
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {playlistItems.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No items in playlist</p>
                <p className="text-xs mt-1">Add content from the left panel</p>
              </div>
            ) : (
              playlistItems.map((item, index) => {
                const content = getContentById(item.contentId)
                if (!content) return null

                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragEnd={handleDragEnd}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, index)}
                    className={`p-3 rounded-lg border bg-dark-600/50 transition-all cursor-move ${
                      draggedItem === index ? 'opacity-50 scale-95' : ''
                    } ${
                      draggedOver === index ? 'border-brand-500 bg-brand-500/10' : 'border-dark-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-4 h-4 text-gray-500" />
                        <span className="text-xs font-mono text-gray-500 w-6 text-center">{item.sequence}</span>
                      </div>
                      
                      {content.thumbnailUrl ? (
                        <img src={content.thumbnailUrl} alt="" className="w-12 h-8 rounded object-cover" />
                      ) : (
                        <div className={`w-12 h-8 rounded flex items-center justify-center ${
                          content.contentType === 'VIDEO' ? 'bg-purple-500/10' : 'bg-blue-500/10'
                        }`}>
                          {content.contentType === 'VIDEO' ? 
                            <Film className="w-3 h-3 text-purple-400" /> : 
                            <ImageIcon className="w-3 h-3 text-blue-400" />
                          }
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-200 truncate">{content.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge color={content.contentType === 'VIDEO' ? 'purple' : 'blue'} size="sm">
                            {content.contentType}
                          </Badge>
                          {content.duration && (
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {content.duration}s
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <button
                        onClick={() => removeContentFromPlaylist(item.id)}
                        className="p-1 rounded text-gray-500 hover:text-red-400 hover:bg-red-500/10"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </Card>
      </div>
    </PageWrapper>
  )
}