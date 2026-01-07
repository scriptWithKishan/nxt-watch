import {IoIosClose} from 'react-icons/io'

import {Container, Close, Logo, BannerDiscription, BannerButton} from './style'

const Banner = props => {
  const {closeBanner} = props

  const handleClick = () => {
    closeBanner()
  }

  return (
    <Container data-testid="banner">
      <Close data-testid="close" onClick={handleClick}>
        <IoIosClose />
      </Close>
      <Logo
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
        alt="nxt watch logo"
      />
      <BannerDiscription>
        Buy Nxt Watch Premium prepaid plans with UPI
      </BannerDiscription>
      <BannerButton>GET IT NOW</BannerButton>
    </Container>
  )
}

export default Banner
