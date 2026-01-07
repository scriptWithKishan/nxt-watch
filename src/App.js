import './App.css'

import {Switch, Route} from 'react-router-dom'

import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './components/Home'
import VideoDetail from './components/VideoDetail'
import Trending from './components/Trending'
import Gaming from './components/Gaming'

const App = () => (
  <Switch>
    <Route path="/Login">
      <Login />
    </Route>
    <ProtectedRoute exact path="/">
      <Home />
    </ProtectedRoute>
    <ProtectedRoute path="/videos/:id">
      <VideoDetail />
    </ProtectedRoute>
    <ProtectedRoute path="/trending">
      <Trending />
    </ProtectedRoute>
    <ProtectedRoute path="/gaming">
      <Gaming />
    </ProtectedRoute>
  </Switch>
)

export default App
