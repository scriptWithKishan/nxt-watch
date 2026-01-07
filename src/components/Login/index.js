import {useState} from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'
import {Redirect, useHistory} from 'react-router-dom'

import {useTheme} from '../../context/ThemeContext'

import {
  Container,
  LoginContainer,
  Logo,
  Input,
  Label,
  Form,
  Checkbox,
  CheckboxLabel,
  CheckboxContainer,
  Submit,
  ErrorMsg,
} from './style'

const Login = () => {
  const {dark} = useTheme()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const history = useHistory()

  const jwtToken = Cookies.get('jwtToken')

  const onSubmitForm = async e => {
    e.preventDefault()

    const userDetails = {
      username,
      password,
    }

    try {
      const response = await axios.post(
        'https://apis.ccbp.in/login',
        JSON.stringify(userDetails),
      )

      const {data} = response

      const token = data.jwt_token

      Cookies.set('jwtToken', token, {expires: 3})
      history.replace('/')
    } catch (err) {
      if (err.response) {
        setError(`*${err.response.data.error_msg}`)
      } else {
        setError('*Something went wrong')
      }
    }
  }

  if (jwtToken) {
    return <Redirect to="/" />
  }

  return (
    <Container dark={dark}>
      <LoginContainer dark={dark}>
        <Logo
          src={
            dark
              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
          }
          alt="website logo"
        />
        <Form onSubmit={onSubmitForm}>
          <Label dark={dark} htmlFor="username">
            USERNAME
          </Label>
          <Input
            value={username}
            dark={dark}
            id="username"
            autoComplete="username"
            type="text"
            placeholder="Username"
            onChange={e => setUsername(e.target.value)}
          />
          <Label dark={dark} htmlFor="password">
            PASSWORD
          </Label>
          <Input
            value={password}
            dark={dark}
            id="password"
            autoComplete="current-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
          />
          <CheckboxContainer>
            <Checkbox
              id="checkbox"
              type="checkbox"
              checked={showPassword}
              onChange={e => setShowPassword(e.target.checked)}
            />
            <CheckboxLabel dark={dark} htmlFor="checkbox">
              Show Password
            </CheckboxLabel>
          </CheckboxContainer>
          <Submit type="submit" value="Login" />
          <ErrorMsg>{error !== '' && error}</ErrorMsg>
        </Form>
      </LoginContainer>
    </Container>
  )
}

export default Login
