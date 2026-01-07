import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: ${props => (props.dark ? '#383838' : '#ffffff')};
`

export const LoginContainer = styled.div`
  padding: 60px 30px;
  box-shadow: ${props => (props.dark ? '' : '0 0 10px 2px #c5c5c5')};
  display: flex;
  flex-direction: column;
  width: 35%;
  background-color: ${props => (props.dark ? '#000000' : '#ffffff')};
  border: 0px solid #ccc;
  border-radius: 8px;
`

export const Logo = styled.img`
  width: 180px;
  height: 50px;
  align-self: center;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  margin: 40px 0px;
`

export const Label = styled.label`
  color: ${props => (props.dark ? '#ccc' : '#94a3b8')};
  font-size: 12px;
  display: block;
  font-weight: 700;
  align-self: flex-start;
  margin: 5px 0px;
`

export const Input = styled.input`
  width: 100%;
  height: 40px;
  padding: 2px 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
  margin-bottom: 20px;
  background-color: ${props => (props.dark ? '#000' : '#fff')};
`

export const Checkbox = styled.input`
  width: 20px;
  height: 20px;
  outline: none;
`

export const CheckboxLabel = styled.label`
  font-size: 14px;
  padding: 0px 5px;
  color: ${props => (props.dark ? '#ccc' : '#000')};
`

export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
`
export const Submit = styled.input`
  width: 100%;
  height: 40px;
  border: 0px solid #ccc;
  border-radius: 8px;
  background-color: #3b82f6;
  color: #ffffff;
  cursor: pointer;
  margin-top: 20px;
`

export const ErrorMsg = styled.p`
  color: red;
  font-size: 10px;
`
