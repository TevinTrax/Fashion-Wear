import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";

function Navbar() {
    return(
        <nav className="w-full bg-white/70 backdrop-blur-md text-gray-800 p-4 z-50 border-b border-gray-200">
            <div className="container mx-auto flex justify-between items-center">
                
                <div>
                    <ul className="flex space-x-4 text-sm font-medium">
                        <li className="cursor-pointer">WOMEN</li>
                        <li className="cursor-pointer">MEN</li>
                        <li className="cursor-pointer">SHOES</li>
                    </ul>
                </div>

                <div className="space-y-1 text-center leading-loose">
                    <h1 className="text-2xl font-medium">CESSNA</h1>
                    <p className="text-sm text-gray-600">Fashion Wear</p>
                </div>

                <div className="flex items-center justify-between gap-8">
                    <div className="cursor-pointer">
                        <FaSearch size={16} className="text-gray-600" />
                    </div>

                    <div className="cursor-pointer">
                        <h2 className="text-sm font-medium">SHOP</h2>
                    </div>

                    <div className="cursor-pointer">
                        <FaUser size={16} className="text-gray-600" />
                    </div>

                    <div className="cursor-pointer">
                        <FaShoppingCart size={16} className="text-gray-600" />
                    </div>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;