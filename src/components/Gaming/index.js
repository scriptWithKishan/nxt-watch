import {useTheme} from '../../context/ThemeContext'

import Header from '../Header'
import Sidebar from '../Sidebar'

import GamingBody from '../GamingBody'

import {Container, Split, Contents} from './style'

const Gaming = () => {
  const {dark} = useTheme()
  return (
    <Container data-testid="gaming" dark={dark}>
      <Header />
      <Split>
        <Sidebar />
        <Contents>
          <GamingBody />
        </Contents>
      </Split>
    </Container>
  )
}

export default Gaming
