import {formatDistanceToNow} from 'date-fns'

import {useTheme} from '../../context/ThemeContext'

import {Container, Thumbnail, Title, Views} from './style'

const GamingVideo = ({details}) => {
  const {id, thumbnailUrl, title, viewCount} = details
  const {dark} = useTheme()

  return (
    <Container to={`videos/${id}`}>
      <Thumbnail src={thumbnailUrl} />
      <Title dark={dark}>{title}</Title>
      <Views dark={dark}>{viewCount} Watching Worldwide</Views>
    </Container>
  )
}

export default GamingVideo
