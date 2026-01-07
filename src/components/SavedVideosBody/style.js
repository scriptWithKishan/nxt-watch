import styled from 'styled-components'

import {RiPlayListAddLine} from 'react-icons/ri'

export const Container = styled.div`
  background-color: ${props => (props.dark ? '#0f0f0f' : '#ebebeb')};
  overflow-y: scroll;
  height: 100%;
`

export const Header = styled.div`
  display: flex;
  align-items: center;
  height: 200px;
  width: 100%;
  background-color: ${props => (props.dark ? '#383838' : '#cccccc')};
  padding: 30px 60px;
  margin-bottom: 20px;
`

export const IconContainer = styled.div`
  height: 120px;
  width: 120px;
  border: 0px solid #ccc;
  border-radius: 100%;
  background-color: ${props => (props.dark ? '#0f0f0f' : '#d7dfe9')};
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 40px;
`

export const Icon = styled(RiPlayListAddLine)`
  font-size: 50px;
  color: #ff0000;
`

export const Heading = styled.h1`
  font-size: 50px;
  color: ${props => (props.dark ? '#ffffff' : '#000000')};
`

export const SuccessContainer = styled.div`
  padding: 50px;
`

export const NoVideosContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 50px;
`

export const NoVideosImage = styled.img`
  height: 400px;
  width: 500px;
`

export const NoVideosTitle = styled.h1`
  font-size: 30px;
  color: ${props => (props.dark ? '#f1f1f1' : '#181818')};
`

export const NoVideosDescription = styled.p`
  font-size: 16px;
  color: ${props => (props.dark ? '#e2e8f0' : '#909090')};
  margin: 0;
`
