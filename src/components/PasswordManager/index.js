import './index.css'
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'

class PasswordManager extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    searchInput: '',
    showPassword: false,
    passwordsList: [],
  }

  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onToggleShowPassword = () => {
    this.setState(prev => ({showPassword: !prev.showPassword}))
  }

  onSubmit = event => {
    event.preventDefault()
    const {website, username, password} = this.state

    const newPassword = {
      id: uuidv4(),
      website,
      username,
      password,
    }

    this.setState(prevState => ({
      passwordsList: [...prevState.passwordsList, newPassword],
      website: '',
      username: '',
      password: '',
    }))
  }

  deletePassword = id => {
    this.setState(prevState => ({
      passwordsList: prevState.passwordsList.filter(p => p.id !== id),
    }))
  }

  render() {
    const {
      website,
      username,
      password,
      passwordsList,
      showPassword,
      searchInput,
    } = this.state

    const filteredPasswords = passwordsList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="app-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />

        <div className="password-manager">
          <form className="form-container" onSubmit={this.onSubmit}>
            <h1 className="form-title">Add New Password</h1>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="input-icon"
              />
              <input
                type="text"
                placeholder="Enter Website"
                className="input-field"
                value={website}
                onChange={this.onChangeWebsite}
              />
            </div>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="input-icon"
              />
              <input
                type="text"
                placeholder="Enter Username"
                className="input-field"
                value={username}
                onChange={this.onChangeUsername}
              />
            </div>

            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="input-icon"
              />
              <input
                type="password"
                placeholder="Enter Password"
                className="input-field"
                value={password}
                onChange={this.onChangePassword}
              />
            </div>

            <button type="submit" className="add-btn">
              Add
            </button>
          </form>

          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            className="form-image-sm"
          />
        </div>

        <div className="passwords-list-section">
          <div className="search-bar">
            <h1 className="your-passwords">
              <p>
              Your Passwords{' '}
              </p>
              <p className="count-badge">{filteredPasswords.length}</p>
            </h1>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
                className="input-icon"
              />
              <input
                type="search"
                placeholder="Search"
                className="input-field"
                value={searchInput}
                onChange={this.onChangeSearchInput}
              />
            </div>
          </div>

          <div className="show-password">
            <input
              type="checkbox"
              id="showPasswords"
              checked={showPassword}
              onChange={this.onToggleShowPassword}
            />
            <label htmlFor="showPasswords">Show Passwords</label>
          </div>

          {filteredPasswords.length === 0 ? (
            <div className="no-passwords">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="no-passwords-img"
              />
              <p>No Passwords</p>
            </div>
          ) : (
            <ul className="passwords-list">
              {filteredPasswords.map(each => (
                <PasswordItem
                  key={each.id}
                  details={each}
                  showPassword={showPassword}
                  deletePassword={this.deletePassword}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default PasswordManager
