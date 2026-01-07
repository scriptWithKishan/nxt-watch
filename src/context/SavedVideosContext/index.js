import {createContext, useContext, useState} from 'react'

const SavedVideosContext = createContext()

export const SavedVideosProvider = ({children}) => {
  const [savedVideos, setSavedVideos] = useState([])

  const addVideo = video => {
    setSavedVideos(prev => [...prev, video])
  }

  const removeVideo = videoId => {
    setSavedVideos(prev => prev.filter(video => video.id !== videoId))
  }

  const isVideoSaved = videoId =>
    savedVideos.some(video => video.id === videoId)

  return (
    <SavedVideosContext.Provider
      value={{savedVideos, addVideo, removeVideo, isVideoSaved}}
    >
      {children}
    </SavedVideosContext.Provider>
  )
}

export const useSavedVideos = () => useContext(SavedVideosContext)
