import styled from 'styled-components'

import {Link} from 'react-router-dom'

export const Container = styled(Link)`
  height: 350px;
  width: 360px;
  padding: 10px;
  margin: 0px 10px;
  margin-bottom: 20px;
  text-decoration: none;
`

export const Thumbnail = styled.img`
  width: 100%;
  heigth: 150px;
  margin-bottom: 10px;
`

export const Split = styled.div`
  display: flex;
`

export const ProfileImg = styled.img`
  height: 35px;
  margin-right: 20px;
`

export const Title = styled.p`
  color: ${props => (props.dark ? '#f1f1f1' : '#181818')};
  font-size: 16px;
  margin: 0px;
`

export const ChannelName = styled.p`
  color: ${props => (props.dark ? '#94a3b8' : '#606060')};
  font-size: 12px;
  margin: 8px 0px;
`

export const Extra = styled.div`
  display: flex;
  align-items: center;
`

export const Views = styled.p`
  font-size: 14px;
  color: ${props => (props.dark ? '#94a3b8' : '#606060')};
  margin: 0px;
  margin-right: 5px;
`

export const Published = styled.p`
  font-size: 14px;
  color: ${props => (props.dark ? '#94a3b8' : '#606060')};
  margin: 0px;
  margin-right: 5px;
`
