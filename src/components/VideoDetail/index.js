import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'
import {useParams} from 'react-router-dom'
import Loader from 'react-loader-spinner'

import {useTheme} from '../../context/ThemeContext'

import Header from '../Header'
import Sidebar from '../Sidebar'

import VideoDetailBody from '../VideoDetailBody'

import {
  Container,
  Split,
  Contents,
  LoadingContainer,
  FailureContainer,
  FailureImage,
  FailureTitle,
  FailureDescription,
  RetryButton,
} from './style'

const apiStatus = {
  loading: 'loading',
  success: 'success',
  failure: 'failure',
}

const VideoDetail = () => {
  const [videoDetail, setVideoDetail] = useState({})
  const [status, setStatus] = useState(apiStatus.loading)

  const {dark} = useTheme()
  const {id} = useParams()
  const jwtToken = Cookies.get('jwtToken')

  const fetchVideoDetails = async () => {
    setStatus(apiStatus.loading)
    try {
      const response = await axios.get(`https://apis.ccbp.in/videos/${id}`, {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      })

      const data = response.data.video_details

      console.log(data)

      const updatedData = {
        publishedAt: data.published_at,
        thumbnailUrl: data.thumbnail_url,
        videoUrl: data.video_url,
        viewCount: data.view_count,
        channel: {
          name: data.channel.name,
          profileImageUrl: data.channel.profile_image_url,
          subscriberCount: data.channel.subscriber_count,
        },
        description: data.description,
        id: data.id,
        title: data.title,
      }

      setVideoDetail(updatedData)
      setStatus(apiStatus.success)
    } catch (err) {
      setStatus(apiStatus.failure)
    }
  }

  const loadingView = () => (
    <LoadingContainer>
      <div className="loader-container" data-testid="loader">
        <Loader
          type="ThreeDots"
          color={dark ? '#ffffff' : '#000000'}
          height="50"
          width="50"
        />
      </div>
    </LoadingContainer>
  )

  const successView = () => <VideoDetailBody videoDetail={videoDetail} />

  const failureView = () => (
    <FailureContainer>
      <FailureImage
        src={
          dark
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure view"
      />
      <FailureTitle dark={dark}>Oops! Something Went Wrong</FailureTitle>
      <FailureDescription dark={dark}>
        We are having some trouble to complete your request.
      </FailureDescription>
      <FailureDescription dark={dark}>Please try again.</FailureDescription>
      <RetryButton onClick={fetchVideoDetails}>Retry</RetryButton>
    </FailureContainer>
  )

  const renderContent = () => {
    if (status === apiStatus.loading) return loadingView()
    if (status === apiStatus.success) return successView()
    return failureView()
  }

  useEffect(() => fetchVideoDetails(), [])

  return (
    <Container data-testid="videoItemDetails" dark={dark}>
      <Header />
      <Split>
        <Sidebar />
        <Contents>{renderContent()}</Contents>
      </Split>
    </Container>
  )
}

export default VideoDetail
