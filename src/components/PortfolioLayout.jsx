import Header from "./Header";
import Footer from "./Footer";

const PortfolioLayout = ({children, siteTitle}) => {

    return(
        <div className="portfolio-layout">
            <Header siteTitle={siteTitle}/>
            <main className="main-content">
                {children}
            </main>
            <Footer/>
        </div>
    )
}

export default PortfolioLayout;