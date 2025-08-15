import Logo from '../assets/logo.svg';
import Action from '../assets/icon_action.svg';
import Avatar from '../assets/avatar.svg';

const Navbar = () => {
  return (
    <nav className="navbar">
      <img src={Logo} alt="logo" className="navbar-logo" aria-hidden='true' />
      <div className="navbar-user">
        <img src={Avatar} alt="user avatar" className="navbar-item" />
        <small className="navbar-item">Antonio Oliveira</small>
        <img src={Action} alt="login button" className="navbar-item" aria-label="Login" />
      </div>
    </nav>
  )
}

export default Navbar;