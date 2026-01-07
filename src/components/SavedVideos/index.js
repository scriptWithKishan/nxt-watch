import {useTheme} from '../../context/ThemeContext'

import Header from '../Header'
import Sidebar from '../Sidebar'
import SavedVideosBody from '../SavedVideosBody'

import {Container, Split, Contents} from './style'

const SavedVideos = () => {
  const {dark} = useTheme()
  return (
    <Container data-testid="savedVideos" dark={dark}>
      <Header />
      <Split>
        <Sidebar />
        <Contents>
          <SavedVideosBody />
        </Contents>
      </Split>
    </Container>
  )
}

export default SavedVideos
