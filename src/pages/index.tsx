import LoginForm from '@/components/LoginForm'
import imageBg from '../../public/login-bg.jpg'

export default function Home() {
  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-no-repeat bg-center bg-cover"
      style={{
        backgroundImage: `url(${imageBg.src})`
      }}
    >
      <div className="absolute inset-0 bg-[#111418CC] backdrop-blur-[7px]"></div>

      <div className="relative z-10 w-full px-4">
        <LoginForm />
      </div>
    </div>
  )
}
