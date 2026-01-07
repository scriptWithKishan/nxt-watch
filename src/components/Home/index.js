import {useTheme} from '../../context/ThemeContext'

import Header from '../Header'
import Sidebar from '../Sidebar'

import HomeBody from '../HomeBody'

import {Container, Split, Contents} from './style'

const Home = () => {
  const {dark} = useTheme()
  return (
    <Container data-testid="home" dark={dark}>
      <Header />
      <Split>
        <Sidebar />
        <Contents>
          <HomeBody />
        </Contents>
      </Split>
    </Container>
  )
}

export default Home
