import {formatDistanceToNow} from 'date-fns'

import {useTheme} from '../../context/ThemeContext'

import {
  Container,
  Thumbnail,
  Split,
  ProfileImg,
  Title,
  ChannelName,
  Extra,
  Views,
  Published,
} from './style'

const HomeVideo = ({
  details: {title, id, thumbnailUrl, channel, viewCount, publishedAt},
}) => {
  const {dark} = useTheme()

  const dateFromNow = formatDistanceToNow(new Date(publishedAt))

  return (
    <Container to={`/videos/${id}`}>
      <Thumbnail src={thumbnailUrl} />
      <Split>
        <ProfileImg src={channel.profileImageUrl} />
        <div>
          <Title dark={dark}>{title}</Title>
          <ChannelName dark={dark}>{channel.name}</ChannelName>
          <Extra>
            <Views dark={dark}>{viewCount} views </Views>
            <Published dark={dark}>{dateFromNow} ago</Published>
          </Extra>
        </div>
      </Split>
    </Container>
  )
}

export default HomeVideo
