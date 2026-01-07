import styled from 'styled-components'

export const Container = styled.div`
  background-color: ${props => (props.dark ? '#0f0f0f' : '#ebebeb')};
  overflow-y: scroll;
  height: 100%;
  padding: 30px;
`

export const Title = styled.p`
  font-size: 20px;
  color: ${props => (props.dark ? '#ebebeb' : '#313131')};
  font-weight: 500;
`

export const Details = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  align-items: center;
`

export const Views = styled.p`
  font-size: 14px;
  color: ${props => (props.dark ? '#d7dfe9' : '#606060')};
`

export const Channel = styled.div`
  display: flex;
  margin-top: 10px;
`

export const ProfileImg = styled.img`
  width: 35px;
  height: 35px;
  margin-right: 20px;
`

export const ChannelName = styled.p`
  font-size: 18px;
  color: ${props => (props.dark ? '#ebebeb' : '#313131')};
  margin: 0;
`

export const Subs = styled.p`
  font-size: 14px;
  color: ${props => (props.dark ? '#d7dfe9' : '#606060')};
  margin-top: 2px;
`

export const Description = styled.p`
  font-size: 16px;
  color: ${props => (props.dark ? '#e2e8f0' : '#383838')};
  margin-top: 25px;
`

export const Interactions = styled.div`
  display: flex;
  align-items: center;
`

export const Button = styled.button`
  display: flex;
  align-items: center;
  font-size: 16px;
  margin: 0px 10px;
  color: ${props => {
    if (props.active) return '#3b82f6'
    if (props.dark) return '#d7dfe9'
    return '#606060'
  }};
  background-color: transparent;
  border: 0px solid #ccc;
  cursor: pointer;
`
