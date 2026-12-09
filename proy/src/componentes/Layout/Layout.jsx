import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom"; // lugar donde react redenriza las rutas hijas

function Layout()
{
    return(
        <div>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer/>
        </div>
    )
}

export default Layout;