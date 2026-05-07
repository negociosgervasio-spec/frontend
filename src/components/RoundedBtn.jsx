import { LuShoppingBag } from "react-icons/lu";

const RoundedBtn = ({ link = "#" }) => {
    return (
        <a href={link} className="btn btn-rounded text-center flex-col align-center justify-center">
            <LuShoppingBag size={24} />
        </a>
    )
}

export default RoundedBtn