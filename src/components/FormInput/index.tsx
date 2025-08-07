import { ReactNode } from "react"
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5"

interface FormInputProps {
  type: string
  name: string
  icon: ReactNode
  placeholder?: string
  isPassword?: boolean
  showPassword?: boolean
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>
}

export default function FormInput({ type, name, icon, placeholder, isPassword, showPassword, setShowPassword }: FormInputProps) {
  const handleShowPassword = () => {
    setShowPassword(!showPassword)
  }

  return (
    <>
      <label
        htmlFor={type}
        className="text-sm font-medium text-[#f1f2f3]"
      >
        {name}
      </label>
      <div className="relative">
        {icon}
        <input
          id={type}
          type={type}
          placeholder={placeholder}
          className="bg-[#21252b80] border-2 border-[#2c313a]/50 focus:border-[#5593f7] outline-none rounded-md w-full placeholder:text-gray-500 py-2 pl-[40px]"
          required
        />

        {isPassword === true && (
          <div
            onClick={handleShowPassword}
            className="absolute text-gray-400 right-3 top-1/2 transform -translate-y-1/2 text-[20px] cursor-pointer hover:text-white transition-colors">
            {showPassword ? <IoEyeOutline /> : <IoEyeOffOutline />}
          </div>
        )}
      </div>
    </>
  )
}
