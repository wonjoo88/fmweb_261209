import { MENU_PAGES } from "@/constants/menu"
import { useLocation } from "react-router"



export default function PlaceholderPage(){

    const {pathname} = useLocation()

    const page = MENU_PAGES.find((menu) => menu.path === pathname)



    return(
        <div>
            {page?.label} 준비중입니다.
        </div>
    )
}