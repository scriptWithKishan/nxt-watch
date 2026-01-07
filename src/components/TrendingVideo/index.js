import {formatDistanceToNow} from 'date-fns'

import {useTheme} from '../../context/ThemeContext'

import {Container, Thumbnail, Title, ChannelName, Views} from './style'

const TrendingVideo = ({details}) => {
  const {channel, id, thumbnailUrl, publishedAt, title, viewCount} = details
  const {dark} = useTheme()

  const updatedDate = formatDistanceToNow(new Date(publishedAt), {
    addSuffix: true,
  })

  return (
    <Container to={`videos/${id}`}>
      <Thumbnail src={thumbnailUrl} />
      <div>
        <Title dark={dark}>{title}</Title>
        <ChannelName dark={dark}>{channel.name}</ChannelName>
        <Views dark={dark}>
          {viewCount} views • {updatedDate}
        </Views>
      </div>
    </Container>
  )
}

export default TrendingVideo
