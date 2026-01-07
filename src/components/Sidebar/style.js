import styled from 'styled-components'

import {TiHome} from 'react-icons/ti'
import {ImFire} from 'react-icons/im'
import {SiYoutubegaming} from 'react-icons/si'
import {RiPlayListAddLine} from 'react-icons/ri'

export const Container = styled.div`
  width: 18%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 30px 0px;
`

export const NavItems = styled.nav`
  display: flex;
  flex-direction: column;
`

export const Icon = styled.div`
  width: 100%;
  padding: 10px 15px;
  background-color: transparent;
  display: flex;
  align-items: center;

  .active-link & {
    background-color: ${props => (props.dark ? '#424242' : '#f1f5f9')};
  }
`

export const HomeIcon = styled(TiHome)`
  font-size: 20px;
  color: #606060;

  .active-link & {
    color: #ff0b37;
  }
`

export const Text = styled.p`
  font-size: 16px;
  color: ${props => (props.dark ? '#ebebeb' : '#424242')};
  font-weight: regular;
  margin: 0px 20px;

  .active-link & {
    font-weight: bold;
  }
`

export const TrendingIcon = styled(ImFire)`
  font-size: 20px;
  color: #606060;

  .active-link & {
    color: #ff0b37;
  }
`

export const GamingIcon = styled(SiYoutubegaming)`
  font-size: 20px;
  color: #606060;

  .active-link & {
    color: #ff0b37;
  }
`

export const SavedIcon = styled(RiPlayListAddLine)`
  font-size: 20px;
  color: #606060;

  .active-link & {
    color: #ff0b37;
  }
`

export const ContactContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 15px;
`

export const ContactText = styled.p`
  font-size: 20px;
  color: ${props => (props.dark ? '#f1f5f9' : '#212121')};
  margin: 0;
`

export const ContactImages = styled.div`
  display: flex;
  align-items: center;
  width: 40%;
  justify-content: space-between;
`

export const ImageIcon = styled.img`
  height: 25px;
  width: 25px;
  margin: 10px 0px;
`

export const ContactDescription = styled.p`
  font-size: 16px;
  color: ${props => (props.dark ? '#f1f5f9' : '#212121')};
  margin: 0;
`
