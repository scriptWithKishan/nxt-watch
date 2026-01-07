import styled from 'styled-components'

export const Container = styled.div`
  background-color: ${props => (props.dark ? '#0f0f0f' : '#ebebeb')};
  overflow-y: scroll;
  height: 100%;
`

export const SearchContainer = styled.div`
  display: flex;
  padding: 30px;
`

export const Input = styled.input`
  width: 32%;
  height: 35px;
  border: 1px solid #909090;
  border-raidus: 1px;
  background-color: ${props => (props.dark ? '#0f0f0f' : '#fff')};
  padding: 5px 10px;
  outline: none;
`

export const SearchButton = styled.button`
  width: 60px;
  height: 35px;
  border: 1px solid #909090;
  border-raidus: 1px;
  background-color: ${props => (props.dark ? '#383838' : '#cccccc')};
  cursor: pointer;
`

export const LoadingContainer = styled.div`
  width: 100%;
  height: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const SuccessContainer = styled.div`
  padding: 30px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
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
