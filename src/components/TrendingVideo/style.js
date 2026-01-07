import styled from 'styled-components'

import {Link} from 'react-router-dom'

export const Container = styled(Link)`
  height: 300px;
  width: 100%;
  display: flex;
  text-decoration: none;
  margin-bottom: 25px;
`

export const Thumbnail = styled.img`
  height: 100%;
  width: 500px;
  margin-right: 25px;
`

export const Title = styled.p`
  font-size: 25px;
  color: ${props => (props.dark ? '#f1f1f1' : '#181818')};
  margin: 0px;
`

export const ChannelName = styled.p`
  font-size: 18px;
  color: ${props => (props.dark ? '#d7dfe9' : '#909090')};
  margin-top: 5px;
`

export const Views = styled.p`
  font-size: 16px;
  color: ${props => (props.dark ? '#d7dfe9' : '#909090')};
`
