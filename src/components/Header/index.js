import {Link, useHistory} from 'react-router-dom'
import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'

import {useTheme} from '../../context/ThemeContext'

import {
  Container,
  Logo,
  Icons,
  Button,
  Sun,
  Moon,
  Image,
  Logout,
  PopContainer,
  Cancel,
  Confirm,
  PopText,
  Buttons,
} from './style'

const Header = () => {
  const {dark, toggleTheme} = useTheme()
  const history = useHistory()

  const onClickLogout = () => {
    Cookies.remove('jwtToken')
    history.replace('/login')
  }

  return (
    <Container dark={dark}>
      <Link style={{display: 'flex', alignItems: 'center'}} to="/">
        <Logo
          src={
            dark
              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
          }
          alt="website logo"
        />
      </Link>
      <Icons>
        <Button data-testid="theme" onClick={toggleTheme}>
          {dark ? <Sun /> : <Moon />}
        </Button>
        <Button>
          <Image
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
            alt="profile"
          />
        </Button>
        <Popup modal trigger={<Logout dark={dark}>Logout</Logout>}>
          {close => (
            <>
              <PopContainer dark={dark}>
                <PopText dark={dark}>Are you sure you want to logout?</PopText>
                <Buttons>
                  <Cancel type="button" onClick={() => close()}>
                    Cancel
                  </Cancel>
                  <Confirm onClick={onClickLogout} type="button">
                    Confirm
                  </Confirm>
                </Buttons>
              </PopContainer>
            </>
          )}
        </Popup>
      </Icons>
    </Container>
  )
}

export default Header
