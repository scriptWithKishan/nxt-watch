import {useState, useEffect} from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {IoIosSearch} from 'react-icons/io'

import Banner from '../Banner'
import HomeVideo from '../HomeVideo'

import {useTheme} from '../../context/ThemeContext'

import {
  Container,
  SearchContainer,
  Input,
  SearchButton,
  LoadingContainer,
  SuccessContainer,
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

const HomeBody = () => {
  const [search, setSearch] = useState('')
  const [screenStatus, setScreenStatus] = useState(apiStatus.loading)
  const [result, setResult] = useState([])
  const [banner, setBanner] = useState(true)

  const closeBanner = () => {
    setBanner(false)
  }

  const {dark} = useTheme()

  const jwtToken = Cookies.get('jwtToken')

  const getVideosData = async () => {
    try {
      const response = await axios.get(
        `https://apis.ccbp.in/videos/all?search=${search}`,
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      )

      const data = response.data.videos
      const updatedData = data.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
        },
        viewCount: video.view_count,
        publishedAt: video.published_at,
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
    <SuccessContainer>
      {result.length === 0 ? (
        <FailureContainer>
          <FailureImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
          />
          <FailureTitle dark={dark}>No Search results found</FailureTitle>
          <FailureDescription dark={dark}>
            Try different key words or remove search filter
          </FailureDescription>
          <RetryButton onClick={() => window.location.reload()}>
            Retry
          </RetryButton>
        </FailureContainer>
      ) : (
        result.map(eachEle => <HomeVideo key={eachEle.id} details={eachEle} />)
      )}
    </SuccessContainer>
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

  return (
    <Container dark={dark}>
      {banner === true && <Banner closeBanner={closeBanner} />}
      <SearchContainer>
        <Input
          dark={dark}
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search"
        />
        <SearchButton
          dark={dark}
          data-testid="searchButton"
          onClick={() => getVideosData()}
        >
          <IoIosSearch style={{fontSize: '16px'}} />
        </SearchButton>
      </SearchContainer>
      {renderContent()}
    </Container>
  )
}

export default HomeBody
