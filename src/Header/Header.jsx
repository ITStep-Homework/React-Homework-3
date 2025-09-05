import "./Header.scss";
import Logo from "../assets/logo.svg";


function Header() {
    return <>
        <header id="header">
            <div className="header__container">
                <img src={Logo} alt="logo" />
                <nav className="header__nav">
                    <ul className="header__nav-list">
                        <li className="header__nav-item"><a href="#">Home</a></li>
                        <li className="header__nav-item"><a href="#">About</a></li>
                        <li className="header__nav-item"><a href="#">Something</a></li>
                        <li className="header__nav-item"><a href="#">Contacts</a></li>
                    </ul>
                </nav>
            </div>
        </header>
        <div className="hero">
            <div className="hero__container">
                <div className="hero__title">Data Guru</div>
                <div className="hero__subtitle">Data Guru - Guru SMP Negeri 1 Cibadak</div>
            </div>
        </div>
    </>
}


export default Header;