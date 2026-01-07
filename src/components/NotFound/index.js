import {useTheme} from '../../context/ThemeContext'

import {Container, Image, Title, Description} from './style'

const NotFound = () => {
  const {dark} = useTheme()

  return (
    <Container dark={dark}>
      <Image
        src={
          dark
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
        }
        alt="not found"
      />
      <Title dark={dark}>Page Not Found</Title>
      <Description dark={dark}>
        We are sorry, the page you requested could not be found.
      </Description>
    </Container>
  )
}

export default NotFound
