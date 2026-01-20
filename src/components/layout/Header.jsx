import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import LogoPath from "../../assets/logoxtp.jpg"
import { MenuOutlined } from "@ant-design/icons";
import MobileNavbar from "./MobileNavbar";
import { useAuth } from "../../context/AuthContext";
import UserDropdown from "../../pageUserDropdown/UserDropdown";
import NotificationBell from "./NotificationBell";

export default function Header() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    // Tách các liên kết thành bên trái và bên phải để chèn logo vào giữa
    // Liên kết các nút với các trang giao diện tương ứng
    const leftLinks = [
        { path: '/AboutUs/PersonalInfo', label: 'THÔNG TIN CÁ NHÂN' },
        { path: '/AboutUs/Skills', label: 'KỸ NĂNG' },
    ];

    const rightLinks = [
        { path: '/AboutUs/Certificates', label: 'CHỨNG CHỈ' },
        { path: '/AboutUs/Contracts', label: 'HỢP ĐỒNG' },
    ];

    // Gộp tất cả các liên kết cho menu di động
    const allNavLinks = [...leftLinks, ...rightLinks];
    
    // Quay về trang chủ khi click logo
    const handleBackHomePage = () => {
        if (currentPath === '/') {
            window.location.reload();
        } else {
            navigate('/');
        }
    }
    
    // Xử lý điều hướng
    const handleSelect = (path) => {
        if (currentPath === path) return;
        const delay = [500, 1000]
        setTimeout(() => {
            navigate(path)
        }, delay[Math.floor(Math.random() * delay.length)])
    }

    const getLinkClass = (path) => {
        const isActive = currentPath === path;
        return `
            relative
            h-full
            flex
            items-center
            font-oswald
            transition
            duration-300
            px-2
            whitespace-nowrap
            ${
                isActive
                    ? `border-yellow-500 text-yellow-500`
                    : `border-transparent hover:border-yellow-500 hover:text-yellow-500`
            }
        `;
    }

    const styles = {
        header: `
            fixed
            top-0
            left-0
            w-full
            h-[90px]
            flex
            items-center
            justify-between
            px-5
            bg-[rgb(1,79,29)]
            z-50
            border-b-[3px]
            border-yellow-500
        `,
        logoImage: `
            h-[70px]
            w-auto
            cursor-pointer
            transition-transform
            duration-300
            hover:scale-110
        `,
        menuIcon: `
            text-2xl
            text-white
            cursor-pointer
            md:hidden
        `,
        authButton: `
            py-3 px-5 
            text-red-500 
            font-bold
            transition duration-300
            underline
            pb-1
        `,
    }

    return (
        <>
            <div className={styles.header}>
                
                {/* --- MOBILE VIEW (Logo ở bên trái) --- */}
                <div className="md:hidden flex items-center w-full justify-between">
                    <img
                        src={LogoPath}
                        alt="Logo"
                        className={styles.logoImage}
                        onClick={handleBackHomePage}
                    />

                    <div className="flex items-center gap-3">
                        {!user ? (
                            <button
                                onClick={() => navigate("/AuthPage", {
                                    state: { from: currentPath }
                                })}
                                className="text-red-500 font-semibold text-sm"
                            >
                                Đăng nhập
                            </button>
                        ) : (
                            <>
                                <NotificationBell />
                                <UserDropdown />
                            </>
                        )}
                        <MenuOutlined
                            className={styles.menuIcon}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        />
                    </div>
                </div>

                {/* --- DESKTOP VIEW --- */}
                {/* Thanh điều hướng chính (được căn giữa) */}
                <nav className="
                    hidden md:flex
                    absolute left-1/2 -translate-x-1/2
                    w-[90%] max-w-[900px] // Giới hạn width để logo không bị quá xa các nút
                    h-full
                    items-center
                    text-white
                    font-medium
                ">
                    <ul className="flex justify-between items-center w-full h-full">
                        {/* CÁC NÚT BÊN TRÁI */}
                        <li className="flex items-center h-full">
                            <ul className="flex items-center h-full gap-6">
                                {leftLinks.map((link) => (
                                    <li key={link.path} className="h-full flex items-center">
                                        <button 
                                            onClick={() => handleSelect(link.path)}
                                            className={getLinkClass(link.path)}
                                        >
                                            {link.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </li>

                        {/* LOGO Ở GIỮA */}
                        <li className="flex-shrink-0">
                            <img
                                src={LogoPath}
                                alt="HL Career Logo"
                                className={styles.logoImage}
                                onClick={handleBackHomePage}
                            />
                        </li>

                        {/* CÁC NÚT BÊN PHẢI */}
                        <li className="flex items-center h-full">
                            <ul className="flex items-center h-full gap-6">
                                {rightLinks.map((link) => (
                                    <li key={link.path} className="h-full flex items-center">
                                        <button 
                                            onClick={() => handleSelect(link.path)}
                                            className={getLinkClass(link.path)}
                                        >
                                            {link.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    </ul>
                </nav>
                
                {/* Nút ĐĂNG NHẬP / USER (ở góc phải nhất) */}
                <div className="hidden md:flex absolute right-5 items-center gap-6">
                    {!user ? (
                        <button
                            onClick={() => 
                                navigate("/AuthPage", {
                                    state: { from: currentPath }
                                })
                            }
                            className={styles.authButton}
                        >
                            Đăng nhập
                        </button>
                    ) : (
                        <>
                            <NotificationBell />
                            <UserDropdown />
                        </>
                    )}
                </div>
            </div>
            
            <MobileNavbar
                navLink={allNavLinks}
                isOpen={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
                currentPath={currentPath}
            />
        </>
    )
}