import styled from 'styled-components'

export const Container = styled.div`
  background-color: ${props => (props.dark ? '#181818' : '#f9f9f9')};
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Image = styled.img`
  height: 400px;
  width: 500px;
`

export const Title = styled.h1`
  font-size: 30px;
  color: ${props => (props.dark ? '#f1f1f1' : '#181818')};
`

export const Description = styled.p`
  font-size: 16px;
  color: ${props => (props.dark ? '#e2e8f0' : '#909090')};
  margin: 0;
`
