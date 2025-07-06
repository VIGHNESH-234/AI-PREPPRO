import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
  {/* Left side - image section */}
  <div style={{
    flex: 1.2,
    backgroundImage: 'url("/download.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}>
    {/* Optional overlay content */}
    <div style={{
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
     <h1
  style={{
    fontSize: '2rem',
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    textShadow: '0 2px 6px rgba(0,0,0,0.7)',
    marginBottom: '0.5rem',
  }}
>
  Welcome to AI-PREPRO 
</h1>

<p
  style={{
    maxWidth: '80%',
    textAlign: 'center',
    color: 'white',
    fontSize: '1.1rem',
    textShadow: '0 1px 3px rgba(0,0,0,0.6)',
  }}
>
  This Website will help you land your dream job , lets walk together in a journey that lead to Hardwork and  Success.
</p>

    </div>
  </div>

  {/* Right side - Clerk SignIn */}
  <div style={{
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }}>
    <SignIn />
  </div>
</div>

  ) 
}