/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { getAuth } from "firebase/auth";
import app from "./Firebase";
import 'react-phone-input-2/lib/style.css';
import FacebookLogin from "react-facebook-login";

export const auth = getAuth(app);

// export const SignInWithFB = () => {
//   const fbLibrary = () => {
//     window.fbAsyncInit = function () {
//       window.FB.init({
//         appId: '291301805425699', // Replace with your Facebook App ID
//         cookie: true,
//         xfbml: true,
//         version: 'v8.0',
//       });
//       // window.FB.AppEvents.logPageView();
//     };

//     (function (d, s, id) {
//       var js,
//         fjs = d.getElementsByTagName(s)[0];
//       if (d.getElementById(id)) {
//         return;
//       }
//       js = d.createElement(s);
//       js.id = id;
//       js.src = 'https://connect.facebook.net/en_US/sdk.js';
//       fjs.parentNode.insertBefore(js, fjs);
//     })(document, 'script', 'facebook-jssdk');
//   };

//   useEffect(() => {
//     fbLibrary();
//   }, []);

//   const responseFacebook = (response) => {
//     // Handle the response when the user logs in with Facebook
//     console.log(response);
//   };

//   return (
//     <FacebookLogin
//       appId="291301805425699" // Replace with your Facebook App ID
//       autoLoad={false}
//       fields="name,email,picture"
//       callback={responseFacebook}
//       cssClass="facebook-login-button"
//       textButton="Login with Facebook"
//     />
//   );
// }

export const SignInWithFB = () => {
  const [userData, setUserData] = useState(null);

  // Callback function for handling Facebook login response
  const handleLogin = (response) => {
    if (response.status !== "unknown") {
      setUserData({
        name: response.name,
        email: response.email,
        picture: response.picture.data.url
      });
    } else {
      console.log("Login failed");
    }
  };

  // Callback function for handling errors
  const handleFailure = (error) => {
    console.error("Facebook Login Error:", error);
  };

  return (
    <div className="App">
      <h1>Facebook Login with React</h1>
      
      {/* Facebook Login Button */}
      <FacebookLogin
        appId="291301805425699"  // Replace with your Facebook App ID
        fields="name,email,picture"
        callback={handleLogin}
        onFailure={handleFailure}
        icon="fa-facebook"  // Optional: Use font-awesome icon for the button
        textButton="Login with Facebook"  // Custom text on the button
      />

      {/* Display user data after successful login */}
      {userData && (
        <div className="user-info">
          <h2>Welcome, {userData.name}!</h2>
          <p>Email: {userData.email}</p>
          <img src={userData.picture} alt="Profile" />
        </div>
      )}
    </div>
  );
};

export default SignInWithFB;
