import React from 'react';
import './NewLoginPage.css';

import googleIcon from '../assets/img/signingoogle.svg';
import facebookIcon from '../assets/img/loginwithfacebook.svg';
import mobileIcon from '../assets/img/loginwithmobileno.png';
import krishnaIllustration from '../assets/img/krishna-illustration.png';

const NewLoginPage: React.FC = () => {
  return (
    <div className="new-login-bg">
      <div className="new-login-container">
        <img src={krishnaIllustration} alt="Krishna Illustration" className="krishna-illustration" />
        <div className="login-title">login</div>
        <div className="login-buttons">
          <button className="login-btn google">
            <img src={googleIcon} alt="Google" className="login-icon" />
            Continue with Google
          </button>
          <button className="login-btn facebook">
            <img src={facebookIcon} alt="Facebook" className="login-icon" />
            Continue with Facebook
          </button>
          <button className="login-btn mobile">
            <img src={mobileIcon} alt="Mobile" className="login-icon" />
            Continue with Mobile
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewLoginPage; 