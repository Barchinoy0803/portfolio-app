import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";

const Footer = () => {
    return (
        <div className="flex gap-4 justify-center p-4 footer">
            <a target="_blank" className="text-2xl" href="https://github.com/Barchinoy0803"><FaGithub /></a>
            <a target="_blank" className="text-2xl" href="https://www.linkedin.com/in/barchinoy"><FaLinkedin /></a>
            <a target="_blank" className="text-2xl" href="https://t.me/Yusupova_Barchinoy"><FaTelegram /></a>
        </div>
    )
}

export default Footer