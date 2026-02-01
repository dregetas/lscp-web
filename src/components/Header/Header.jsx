import { 
  IoMdSettings, 
  IoMdInformationCircleOutline 
} from "react-icons/io";
import { 
  MdOutlineAccountCircle, 
  MdOutlineExitToApp 
} from "react-icons/md";
import "./Header.css";

const Header = ({ onOpenSettings, onOpenAbout }) => {

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-badge">LS</div>
        <h1 className="logo">LSCP</h1>
        <span className="beta">Beta</span>
      </div>

      <nav className="header-nav">
        <button onClick={onOpenSettings} title="Settings">
          <IoMdSettings />
        </button>

        <button onClick={onOpenAbout} title="About">
          <IoMdInformationCircleOutline />
        </button>

        {/* <button title="Profile">
          <MdOutlineAccountCircle />
        </button> */}

        {/* <button title="Exit">
          <MdOutlineExitToApp />
        </button> */}
      </nav>
    </header>
  );
};

export default Header;
