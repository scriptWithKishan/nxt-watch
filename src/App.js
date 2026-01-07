import './App.css'

import {Switch, Route} from 'react-router-dom'

import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './components/Home'
import VideoDetail from './components/VideoDetail'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import NotFound from './components/NotFound'

const App = () => (
  <Switch>
    <Route exact path="/login">
      <Login />
    </Route>
    <ProtectedRoute exact path="/">
      <Home />
    </ProtectedRoute>
    <ProtectedRoute exact path="/videos/:id">
      <VideoDetail />
    </ProtectedRoute>
    <ProtectedRoute exact path="/trending">
      <Trending />
    </ProtectedRoute>
    <ProtectedRoute exact path="/gaming">
      <Gaming />
    </ProtectedRoute>
    <ProtectedRoute exact path="/saved-videos">
      <SavedVideos />
    </ProtectedRoute>
    <Route>
      <NotFound />
    </Route>
  </Switch>
)

export default App
