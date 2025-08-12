
const NavButtons = ({ item, handleChangeSection, activeSection }: { item: any; activeSection: string; handleChangeSection: Function; }) => {
    return (
        <button
            key={item.name}
            onClick={() => handleChangeSection(item.name)}
            className={`min-[600px]:w-full h-fit px-4 py-3 max-[850px]:px-4 max-[850px]:py-2 max-[600px]:p-1 max-[600px]:mx-0 transition-all duration-200 bg-nav-bg text-nav-text
                ${activeSection === item.name
                    ? 'bg-nav-bg-selected'
                    : 'text-nav-text hover:text-nav-text-hover hover:bg-nav-bg-hover'
                }`}
            style={{ borderRadius: 'var(--rounded-element)' }}
        >
            <p className={`font-semibold uppercase text-left line-clamp-1 max-[850px]:text-center max-[850px]:flex flex-col justify-center items-center gap-1 `}>
                <span className="size-4 inline-block min-[850px]:me-4 align-middle max-[850px]:size-6 max-[600px]:size-4">
                    {item.icon}
                </span>
                <span className='max-[850px]:text-[9px] max-[600px]:text-[7px]'>
                    {item.name}
                </span>
            </p>
        </button>
    )
}

export default NavButtons