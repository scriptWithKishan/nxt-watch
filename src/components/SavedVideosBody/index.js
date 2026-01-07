import {useTheme} from '../../context/ThemeContext'
import {useSavedVideos} from '../../context/SavedVideosContext'

import TrendingVideo from '../TrendingVideo'

import {
  Container,
  Header,
  IconContainer,
  Icon,
  Heading,
  SuccessContainer,
  NoVideosContainer,
  NoVideosImage,
  NoVideosTitle,
  NoVideosDescription,
} from './style'

const SavedVideosBody = () => {
  const {dark} = useTheme()
  const {savedVideos} = useSavedVideos()

  const noVideosView = () => (
    <NoVideosContainer>
      <NoVideosImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
      />
      <NoVideosTitle dark={dark}>No saved videos found</NoVideosTitle>
      <NoVideosDescription dark={dark}>
        You can save your videos while watching them
      </NoVideosDescription>
    </NoVideosContainer>
  )

  const savedVideosView = () => (
    <>
      <Header dark={dark} data-testid="banner">
        <IconContainer dark={dark}>
          <Icon />
        </IconContainer>
        <Heading dark={dark}>Saved Videos</Heading>
      </Header>
      <SuccessContainer>
        {savedVideos.map(video => (
          <TrendingVideo key={video.id} details={video} />
        ))}
      </SuccessContainer>
    </>
  )

  return (
    <Container dark={dark}>
      {savedVideos.length === 0 ? noVideosView() : savedVideosView()}
    </Container>
  )
}

export default SavedVideosBody
