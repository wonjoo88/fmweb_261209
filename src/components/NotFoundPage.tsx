import { URLS } from "@/constants/urls";
import { Link } from "react-router";



export default function NotFoundPage(){
    return(
        <>
            <div>없는 페이지 입니다.</div>
            <Link to={URLS.HOME}>홈으로 이동</Link>
        </>
    )
}