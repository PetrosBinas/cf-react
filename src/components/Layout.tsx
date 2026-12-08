import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
    children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <>
            <Header/>
            <div className="container mx-auto min-h- pt-24[95vh]">{children}</div>
            <Footer/>
        </>
    )
}
export default Layout;