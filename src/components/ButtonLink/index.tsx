export default function ButtonLink({ name, icon } : { name: string, icon: React.ReactNode }) {
    return (
        <button className="border border-[#2C313A]/50 rounded-xl bg-[#111418] text-[#F1F2F3] h-[45px] flex items-center justify-center gap-2 hover:bg-[#5593F7] hover:text-[#111418] transition-colors duration-300 ease-in-out cursor-pointer">
            {icon}
            <span className="text-sm font-medium">{name}</span>
        </button>
    )
}