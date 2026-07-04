'use client'
import dynamic from "next/dynamic";
import type { NextPage } from "next"
import AcademyBar from "@/components/academy-bar"; // <-- direct import, not from barrel
import { useSelector } from "react-redux";
import { closeAcademy, selectIsAcademyOpen } from "@/redux/slices/modalSlice";
import { useAppDispatch } from "@/hooks/redux";

const MapComponent = dynamic(() => import("@/components/map-component"), {
    ssr: false,
    loading: () => <p className="p-4 text-center">Loading interactive map...</p>,
});

const Dashboard: NextPage = () => {
    const dispatch = useAppDispatch();
    const isAcademyOpen = useSelector(selectIsAcademyOpen);
    return (
        <div className="relative h-full w-full">
            <MapComponent />
            {isAcademyOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/30 z-[999]"
                        onClick={() => dispatch(closeAcademy())}
                    />
                    <div className="absolute top-5 left-5 bottom-5 z-[1000] w-[380px]">
                        <AcademyBar onClose={() => dispatch(closeAcademy())} />
                    </div>
                </>
            )}
        </div>
    )
}
export default Dashboard;