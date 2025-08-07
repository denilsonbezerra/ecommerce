import { useState } from "react"
import { MdOutlineEmail, MdLockOutline } from "react-icons/md"
import { FiGithub } from "react-icons/fi";
import { FaGoogle } from "react-icons/fa";
import Link from "next/link";
import FormInput from "../FormInput"
import ButtonLink from "../ButtonLink";

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false)


    return (
        <div className="w-full max-w-md mx-auto">
            <div className="bg-gradient-to-br from-[#181b20cc] to-[#1d2025e6] backdrop-blur-lg border border-[#2c313a]/50 rounded-lg">
                <div className="flex flex-col p-6 text-center">
                    <h1 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#5593f7] to-[#1d4fd7]">Bem-vindo de volta</h1>
                    <p className="text-sm text-gray-400 ">entre na sua conta para continuar</p>
                </div>

                <div className="pt-0 p-6 space-y-6">
                    <form onSubmit={(e) => { e.preventDefault() }} className="space-y-4">
                        <div className="space-y-2">
                            <FormInput
                                type="email"
                                name="Email"
                                icon={<MdOutlineEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer transition-all" size={20} />}
                                placeholder="Email"
                                isPassword={false}
                                showPassword={showPassword}
                                setShowPassword={setShowPassword}
                            />
                            <FormInput
                                type={showPassword ? "text" : "password"}
                                name="Password"
                                icon={<MdLockOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer transition-all" size={20} />}
                                placeholder="Password"
                                isPassword={true}
                                showPassword={showPassword}
                                setShowPassword={setShowPassword}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded-sm border border-[#2C313A]/50 text-[#5593F7]"
                                />
                                <span className="text-gray-400">Lembrar-me</span>
                            </label>

                            <Link
                                href="/forgot-password"
                                className="text-sm text-[#5593F7] hover:text-[#5593F7]/80 transition-colors"
                            >
                                Esqueceu sua senha?
                            </Link>
                        </div>
                        <button
                            type="submit"
                            className="w-full p-2 bg-gradient-to-r from-[#5593F7] to-[#1D4fD7] rounded-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:shadow-[#4896ff26]  active:scale-98 cursor-pointer font-bold"
                        >
                            ENTRAR
                        </button>
                    </form>
                    <div className="w-full flex items-center justify-center gap-2">
                        <div className="w-[30%] h-[1px] bg-[#2C313A]"></div>
                        <p className="text-[12px] text-gray-400">OU CONTINUE COM</p>
                        <div className="w-[30%] h-[1px] bg-[#2C313A]"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <ButtonLink
                            name="GitHub"
                            icon={<FiGithub size={20} />}
                        />
                        <ButtonLink
                            name="Google"
                            icon={<FaGoogle size={20} />}
                        />
                    </div>
                    <div className="flex items-center justify-center text-center text-sm text-gray-400 gap-1">
                        <span>Não tem uma conta?</span>
                        <Link
                            href="register"
                            className="text-[#5593F7] hover:text-[#5593F7]/80 transition-colors"
                        >
                            Cadastre-se
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}