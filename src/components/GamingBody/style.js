import styled from 'styled-components'

import {SiYoutubegaming} from 'react-icons/si'

export const Container = styled.div`
  background-color: ${props => (props.dark ? '#0f0f0f' : '#ebebeb')};
  overflow-y: scroll;
  height: 100%;
`

export const LoadingContainer = styled.div`
  width: 100%;
  height: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const SuccessContainer = styled.div`
  padding: 50px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
`

export const Header = styled.div`
  display: flex;
  align-items: center;
  height: 200px;
  width: 100%;
  background-color: ${props => (props.dark ? '#383838' : '#cccccc')};
  padding: 30px 60px;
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

export const Icon = styled(SiYoutubegaming)`
  font-size: 50px;
  color: #ff0000;
`

export const Heading = styled.h1`
  font-size: 50px;
  color: ${props => (props.dark ? '#ffffff' : '#000000')};
`

export const FailureContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 50px;
`

export const FailureImage = styled.img`
  height: 400px;
  width: 500px;
`

export const FailureTitle = styled.h1`
  font-size: 30px;
  color: ${props => (props.dark ? '#f1f1f1' : '#181818')};
`

export const FailureDescription = styled.p`
  font-size: 16px;
  color: ${props => (props.dark ? '#e2e8f0' : '#909090')};
  margin: 0;
`

export const RetryButton = styled.button`
  height: 50px;
  width: 100px;
  background-color: #4f46e5;
  border: 0px solid #ccc;
  border-radius: 5px;
  margin-top: 20px;
  color: #fff;
  font-weight: 500;
  cursor: pointer;
`
