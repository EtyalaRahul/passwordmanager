import './index.css'
import {Component} from 'react'

class PasswordItem extends Component {
  onDelete = () => {
    const {details, deletePassword} = this.props
    deletePassword(details.id)
  }

  render() {
    const {details, showPassword} = this.props
    const {website, username, password} = details

    return (
      <li className="password-item">
        <p className="website">{website}</p>
        <p className="username">{username}</p>

        {showPassword ? (
          <p className="password-text">{password}</p>
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
            className="stars"
          />
        )}

        <button
          className="delete-btn"
          data-testid="delete"
          onClick={this.onDelete}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
            alt="delete"
          />
        </button>
      </li>
    )
  }
}

export default PasswordItem
