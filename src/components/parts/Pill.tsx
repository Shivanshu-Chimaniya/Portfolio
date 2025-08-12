
const Pill = ({ text }: { key?: number, text: string }) => {
    return (
        <span className="text-[10px] bg-pill-bg text-pill-text px-1 py-0.5" style={{ borderRadius: 'var(--rounded-element)' }}>
            {text}
        </span>
    )
}

export default Pill