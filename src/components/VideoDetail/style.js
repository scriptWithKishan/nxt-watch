import styled from 'styled-components'

export const Container = styled.div`
  background-color: ${props => (props.dark ? '#181818' : '#f9f9f9 ')};
  height: 100vh;
  heigth: 100%;
`

export const Split = styled.div`
  display: flex;
  height: 90%;
`

export const Contents = styled.div`
  width: 82%;
  height: 100%;
`

export const LoadingContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`
