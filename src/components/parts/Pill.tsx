
const Pill = ({ text }: { key?: number, text: string }) => {
    return (
        <span className="text-[10px] bg-blue-500/10 text-blue-300 px-1 py-0.5 rounded">
            {text}
        </span>
    )
}

export default Pill