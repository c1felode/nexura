'use client'
import { useAppDispatch, useAppSelector } from "@/hooks/redux"
import { openAcademy, selectIsAcademyOpen, selectModalId, setModalId } from "@/redux/slices/modalSlice"
import { StarRating } from "./start-rating"

interface IAcademyItem {
    id: number,
    name: string,
    descr: string
}

export const AcademyItem: React.FC<IAcademyItem> = ({name, id, descr}) => {
    const openAcademyModal = () => {
        dispatch(openAcademy())
        dispatch(setModalId(id))
    }
    const dispatch = useAppDispatch();
    const modalId = useAppSelector(selectModalId);
    const isAcademyOpen = useAppSelector(selectIsAcademyOpen);
    return (
        <li className={`cursor-pointer flex justify-between px-4 py-5 border-t border-l-foreground ${id === modalId && isAcademyOpen ? 'bg-muted' : ''}`} 
            onClick={() => openAcademyModal()}>
            <div className="w-fit h-full">
                <h3>{name}</h3>
                    <div className="flex max-w-24 items-center">
                        <StarRating/>

                        <span className="ml-1 text-sm">5.0</span>
                    </div>
                <p className="text-xs font-extralight w-[70%] line-clamp-2 overflow-hidden text-ellipsis">{descr}</p>
            </div>
            <div className="max-w-20 w-full bg-primary flex justify-center items-center text-white">logo</div>
        </li>
    )
}