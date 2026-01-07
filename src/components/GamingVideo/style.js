import styled from 'styled-components'

import {Link} from 'react-router-dom'

export const Container = styled(Link)`
  height: 450px;
  width: 350;
  text-decoration: none;
  margin-bottom: 25px;
  margin: 20px 20px;
`

export const Thumbnail = styled.img`
  height: 380px;
  width: 100%;
  margin-right: 25px;
`

export const Title = styled.p`
  font-size: 18px;
  color: ${props => (props.dark ? '#f1f1f1' : '#181818')};
  margin: 0px;
`

export const Views = styled.p`
  font-size: 14px;
  color: ${props => (props.dark ? '#d7dfe9' : '#909090')};
  margin-top: 2px;
`
