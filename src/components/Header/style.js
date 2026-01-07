import styled from 'styled-components'

import {FaMoon} from 'react-icons/fa'
import {IoSunnyOutline} from 'react-icons/io5'

export const Container = styled.div`
    background-color: ${props => (props.dark ? '#181818' : '#f9f9f9 ')};
    height: 10%;
    display: flex;
    justify-content: space-between;
    align-items; center;
    padding: 0px 50px;
`

export const Logo = styled.img`
  width: 120px;
  height: 30px;
  align-self: center;
`

export const Icons = styled.div`
  display: flex;
  align-items: center;
`

export const Button = styled.button`
  background-color: transparent;
  border: 0px solid #ccc;
  cursor: pointer;
  margin: 0px 10px;
`

export const Sun = styled(IoSunnyOutline)`
  font-size: 25px;
  color: #fff;
`

export const Moon = styled(FaMoon)`
  font-size: 25px;
  color: #000;
`

export const Image = styled.img`
  height: 25px;
`

export const Logout = styled.button`
  height: 30px;
  width: 70px;
  border: 2px solid ${props => (props.dark ? '#fff' : '#3b82f6')};
  border-radius: 2px;
  color: ${props => (props.dark ? '#fff' : '#3b82f6')};
  font-size: 14px;
  background-color: transparent;
  cursor: pointer;
  margin: 0px 10px;
  font-weight: 600;
`

export const PopContainer = styled.div`
  padding: 25px 50px;
  background-color: ${props => (props.dark ? '#313131' : '#fff')};
  display: flex;
  flex-direction: column;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Cancel = styled.button`
  border: 2px solid #606060;
  border-radius: 2px;
  padding: 10px 15px;
  color: #606060;
  font-size: 16px;
  font-weight: 600;
  background-color: transparent;
  cursor: pointer;
  margin: 10px;
`
export const Confirm = styled.button`
  border: 2px solid #3b82f6;
  border-radius: 2px;
  padding: 10px 15px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  background-color: #3b82f6;
  cursor: pointer;
  margin: 10px;
`

export const PopText = styled.p`
  color: ${props => (props.dark ? '#fff' : '#00306e')};
  font-size: 16px;
`

export const Buttons = styled.div`
  display: flex;
  align-items: center;
`
