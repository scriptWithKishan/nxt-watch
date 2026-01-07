import styled from 'styled-components'

export const Container = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  height: 30%;
  width: 100%;
  padding: 10px 40px;
  display: flex;
  flex-direction: column;
`

export const Close = styled.button`
  background-color: transparent;
  border: 0px solid #ccc;
  align-self: flex-end;
  font-size: 30px;
  cursor: pointer;
`

export const Logo = styled.img`
  align-self: flex-start;
  heigth: 50px;
  width: 150px;
`

export const BannerDiscription = styled.p`
  align-self: flex-start;
  font-size: 20px;
  color: #313131;
`

export const BannerButton = styled.button`
  align-self: flex-start;
  padding: 10px 10px;
  font-size: 14px;
  color: #313131;
  border: 2px solid #313131;
  border-radius: 2px;
  background-color: transparent;
`
