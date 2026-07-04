interface IAcademyBar {
    className?: string
    onClose?: () => void
}

const AcademyBar: React.FC<IAcademyBar> = ({ className, onClose }) => {
    return (
        <div className={`bg-white h-full w-full overflow-scroll scrollbar-thin border border-foreground rounded-lg shadow-xl ${className}`}>
            <div className="sticky top-0 bg-white py-6 border-b border-t-foreground flex items-center justify-between px-4">
                <span>some text</span>
                {onClose && (
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800">
                        ✕
                    </button>
                )}
            </div>
        </div>
    )
}

export default AcademyBar;