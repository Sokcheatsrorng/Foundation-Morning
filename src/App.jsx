
import './App.css'

import FacebookLogo from './assets/facebook.jpg'
import GithubLogo from './assets/github.png'
import GoogleLogo from './assets/google.png'
import { useLoginWithFacebook } from './components/auth/FacebookAuthComponent';
import { useLoginWithGithub } from './components/auth/GithubAuthComponent';
import { useLoginWithGoogle } from './components/auth/GoogleAuthComponent';

function App() {
  const { login: githubLogin, logout: githubLogout, isPending: githubPending, user: githubUser } = useLoginWithGithub();
  const { facebookLogin, logout: facebookLogout, isPending: facebookPending, user: facebookUser } = useLoginWithFacebook();
  const { googleLogin, logout: googleLogout, isPending: googlePending, user: googleUser } = useLoginWithGoogle();
  // Use whichever user is logged in (since they all use the same Firebase auth)
  const currentUser = githubUser || facebookUser || googleUser;
  const isPending = githubPending || facebookPending || googlePending;
  // Determine which provider is being used
  const getProvider = () => {
    if (githubUser) return 'GitHub';
    if (facebookUser) return 'Facebook';
    if (googleUser) return 'Google';
    return '';
  };
  // Use the logout function from whichever service the user is logged in with
  const handleLogout = () => {
    if (githubUser) {
      githubLogout();
    } else if (facebookUser) {
      facebookLogout();
    } else if (googleUser) {
      googleLogout();
    }
  };
  const userProfile = currentUser?.photoURL;
  console.log("the currentUser=====?:", userProfile);

  return (
    <div>
      <h1>OAuth Login Demo</h1>

      {currentUser ? (
        // User is logged in
        <div>
          <h2>Welcome, {currentUser.displayName || currentUser.email}!</h2>
          <p>You are logged in with {getProvider()}</p>
          <div style={{ margin: '10px 0' }}>
            {console.log("The profile user: ", currentUser?.photoURL)}
             
             <img
                src={`${userProfile}`}
                alt="Profile"
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  border: '2px solid #ccc'
                }}
                onError={(e) => {
                  console.log('Image failed to load:', currentUser?.photoURL);
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            {/* {currentUser?.phtoURL? (
              <img
                src={currentUser?.photoURL}
                alt="Profile"
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  border: '2px solid #ccc'
                }}
                onError={(e) => {
                  console.log('Image failed to load:', currentUser?.photoURL);
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null} */}
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                backgroundColor: '#007bff',
                color: 'white',
                display: currentUser.photoURL ? 'none' : 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 'bold'
              }}
            >
              {(currentUser.displayName || currentUser.email || 'U').charAt(0).toUpperCase()}
            </div>
          </div>
          <button className="btn" onClick={handleLogout}>
            {isPending ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      )
      : (
          // User is not logged in
          <div>
            <h2>Login with Google</h2>
           
            <div className="App">
              <button className="btn" onClick={googleLogin}>
                {googlePending ? "Loading..." : (
                 <span style={{display:'flex', gap:2}}>
                  <img src={GoogleLogo} alt="" width={30} height={30} />
                 Login With Google
                 </span>
                )
                }
              </button>
            </div>
            <h2>Login with GitHub</h2>
            <div className="App">
              <button className="btn" onClick={githubLogin}>
                {githubPending ? "Loading..." : 
                (
                 <span style={{display:'flex', gap:2}}>
                  <img src={GithubLogo} alt="" width={30} height={30}/>
                 Login With GitHub

                 </span>
                )
                }
              </button>
            </div>
            <h2>Login with Facebook</h2>
            <div className="App">
              <button onClick={facebookLogin}>
                {facebookPending ? "Loading..." : (
                 <span style={{display:'flex', gap:2}}>
                  <img src={FacebookLogo} alt="" width={30} height={30} />
                 Login With Facebook

                 </span>
                )
                
                 
                
                }
              </button>
            </div>
          </div>
        )}
    </div>
  )
}

export default App
