import {useState, useEffect} from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import TrendingVideo from '../TrendingVideo'

import {useTheme} from '../../context/ThemeContext'

import {
  Container,
  LoadingContainer,
  SuccessContainer,
  Header,
  IconContainer,
  Icon,
  Heading,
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

const TrendingBody = () => {
  const [screenStatus, setScreenStatus] = useState(apiStatus.loading)
  const [result, setResult] = useState([])

  const {dark} = useTheme()

  const jwtToken = Cookies.get('jwtToken')

  const getVideosData = async () => {
    try {
      const response = await axios.get(`https://apis.ccbp.in/videos/trending`, {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      })

      const data = response.data.videos

      const updatedData = data.map(eachEle => ({
        channel: {
          name: eachEle.channel.name,
          profileImageUrl: eachEle.channel.profile_image_url,
        },
        id: eachEle.id,
        publishedAt: eachEle.published_at,
        thumbnailUrl: eachEle.thumbnail_url,
        title: eachEle.title,
        viewCount: eachEle.view_count,
      }))

      setResult(updatedData)

      setScreenStatus(apiStatus.success)
    } catch (err) {
      setScreenStatus(apiStatus.failure)
    }
  }

  useEffect(() => getVideosData(), [])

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

  const successView = () => (
    <>
      <Header dark={dark} data-testid="banner">
        <IconContainer dark={dark}>
          <Icon />
        </IconContainer>
        <Heading dark={dark}>Trending</Heading>
      </Header>
      <SuccessContainer>
        {result.map(eachEle => (
          <TrendingVideo key={eachEle.id} details={eachEle} />
        ))}
      </SuccessContainer>
    </>
  )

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
      <RetryButton onClick={() => window.location.reload()}>Retry</RetryButton>
    </FailureContainer>
  )

  const renderContent = () => {
    if (screenStatus === apiStatus.loading) return loadingView()
    if (screenStatus === apiStatus.success) return successView()
    return failureView()
  }

  return <Container dark={dark}>{renderContent()}</Container>
}

export default TrendingBody
