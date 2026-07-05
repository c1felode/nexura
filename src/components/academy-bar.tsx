'use client'
import { useEffect, useState } from "react"
import { academiesList, TAcademyProps } from "./academies-list"
import { useAppSelector } from "@/hooks/redux"
import { selectModalId } from "@/redux/slices/modalSlice"

interface IAcademyBar {
    className?: string
    onClose?: () => void
}

const AcademyBar: React.FC<IAcademyBar> = ({ className, onClose }) => {
    const [academy, setAcademy] = useState<TAcademyProps>()
    const id = useAppSelector(selectModalId)
    useEffect(()=>{
        const ac: TAcademyProps = academiesList.filter(item => item.id == id)[0]
        setAcademy(ac)
    },[id])
    return (
        <div className={`bg-white h-full w-full overflow-scroll scrollbar-thin border-l border-foreground rounded-sm shadow-xl ${className}`}>
            <div className="sticky top-0 bg-white py-6 border-b border-t-foreground flex items-center justify-between px-4">
                <span>{academy?.name}</span>
                {onClose && (
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800">
                        ✕
                    </button>
                )}
            </div>

            <div className="px-4 py-5">
                {academy?.descr}
            </div>
        </div>
    )
}

export default AcademyBar;