import {useTheme} from '../../context/ThemeContext'

import Header from '../Header'
import Sidebar from '../Sidebar'

import TrendingBody from '../TrendingBody'

import {Container, Split, Contents} from './style'

const Trending = () => {
  const {dark} = useTheme()
  return (
    <Container data-testid="trending" dark={dark}>
      <Header />
      <Split>
        <Sidebar />
        <Contents>
          <TrendingBody />
        </Contents>
      </Split>
    </Container>
  )
}

export default Trending
