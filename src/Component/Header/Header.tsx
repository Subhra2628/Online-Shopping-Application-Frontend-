import Navbar from "./Navbar";
// import Search from "./Search";
import Search from "./Search";
interface HeaderProps {
  onSearch: (query: string) => void;
}
function Header({ onSearch }: HeaderProps)
{
    return(
        
        <header>
        <Navbar/>
            <Search onSearch={onSearch} />
</header>
        
    )
}
export default Header;