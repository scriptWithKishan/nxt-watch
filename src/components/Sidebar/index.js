import {NavLink} from 'react-router-dom'

import {useTheme} from '../../context/ThemeContext'

import {
  Container,
  NavItems,
  Icon,
  HomeIcon,
  Text,
  TrendingIcon,
  GamingIcon,
  SavedIcon,
  ContactContainer,
  ContactText,
  ContactImages,
  ImageIcon,
  ContactDescription,
} from './style'

const Sidebar = () => {
  const {dark} = useTheme()

  return (
    <Container>
      <NavItems>
        <NavLink
          exact
          to="/"
          style={{textDecoration: 'none'}}
          activeClassName="active-link"
        >
          <Icon dark={dark}>
            <HomeIcon dark={dark} />
            <Text dark={dark}>Home</Text>
          </Icon>
        </NavLink>
        <NavLink
          to="/trending"
          style={{textDecoration: 'none'}}
          activeClassName="active-link"
        >
          <Icon dark={dark}>
            <TrendingIcon dark={dark} />
            <Text dark={dark}>Trending</Text>
          </Icon>
        </NavLink>
        <NavLink
          to="/gaming"
          style={{textDecoration: 'none'}}
          activeClassName="active-link"
        >
          <Icon dark={dark}>
            <GamingIcon dark={dark} />
            <Text dark={dark}>Gaming</Text>
          </Icon>
        </NavLink>
        <NavLink
          to="/saved-videos"
          style={{textDecoration: 'none'}}
          activeClassName="active-link"
        >
          <Icon dark={dark}>
            <SavedIcon dark={dark} />
            <Text dark={dark}>Saved Videos</Text>
          </Icon>
        </NavLink>
      </NavItems>
      <ContactContainer>
        <ContactText dark={dark}>CONTACT US</ContactText>
        <ContactImages>
          <ImageIcon
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
            alt="facebook logo"
          />
          <ImageIcon
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
            alt="twitter logo"
          />
          <ImageIcon
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
            alt="linked in logo"
          />
        </ContactImages>
        <ContactDescription dark={dark}>
          Enjoy! Now to see your channels and recommendations!
        </ContactDescription>
      </ContactContainer>
    </Container>
  )
}

export default Sidebar
