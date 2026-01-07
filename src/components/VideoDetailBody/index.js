import {useState, useEffect} from 'react'
import ReactPlayer from 'react-player'
import {formatDistanceToNow} from 'date-fns'

import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {RiPlayListAddLine} from 'react-icons/ri'

import {useTheme} from '../../context/ThemeContext'
import {useSavedVideos} from '../../context/SavedVideosContext'

import {
  Container,
  Title,
  Details,
  Views,
  Channel,
  ProfileImg,
  ChannelName,
  Subs,
  Description,
  Interactions,
  Button,
} from './style'

const VideoDetailBody = ({videoDetail}) => {
  const [like, setLike] = useState(false)
  const [dislike, setDislike] = useState(false)

  const {dark} = useTheme()
  const {addVideo, removeVideo, isVideoSaved} = useSavedVideos()

  const {
    videoUrl,
    title,
    publishedAt,
    viewCount,
    channel,
    description,
    id,
  } = videoDetail

  const isSaved = isVideoSaved(id)

  const updatedDate = formatDistanceToNow(new Date(publishedAt), {
    addSuffix: true,
  })

  const toggleLike = () => {
    if (like) {
      setLike(false)
    } else {
      setLike(true)
      setDislike(false)
    }
  }

  const toggleDislike = () => {
    if (dislike) {
      setDislike(false)
    } else {
      setDislike(true)
      setLike(false)
    }
  }

  const toggleSave = () => {
    if (isSaved) {
      removeVideo(id)
    } else {
      addVideo(videoDetail)
    }
  }

  return (
    <Container dark={dark}>
      <ReactPlayer url={videoUrl} width="100%" height="580px" controls />
      <Title dark={dark}>{title}</Title>
      <Details>
        <Views dark={dark}>
          {viewCount} views • {updatedDate}
        </Views>
        <Interactions>
          <Button onClick={toggleLike} active={like} dark={dark}>
            <AiOutlineLike style={{marginRight: '5px'}} />
            Like
          </Button>
          <Button onClick={toggleDislike} active={dislike} dark={dark}>
            <AiOutlineDislike style={{marginRight: '5px'}} />
            Dislike
          </Button>
          <Button onClick={toggleSave} active={isSaved} dark={dark}>
            <RiPlayListAddLine style={{marginRight: '5px'}} />
            {isSaved ? 'Saved' : 'Save'}
          </Button>
        </Interactions>
      </Details>
      <hr style={{color: '#909090'}} />
      <Channel>
        <ProfileImg src={channel.profileImageUrl} />
        <div>
          <ChannelName dark={dark}>{channel.name}</ChannelName>
          <Subs dark={dark}>{channel.subscriberCount} subscribers</Subs>
          <Description dark={dark}>{description}</Description>
        </div>
      </Channel>
    </Container>
  )
}

export default VideoDetailBody
