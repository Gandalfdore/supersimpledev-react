import { Header } from '../../components/Header'
import './PageNotFound.css'

export function PageNotFound() {
    return (
        <>
        <title>Page Not Found</title>
            <Header />
            <div className="page-not-found-page">
                <h1>Page Not Found</h1>
                <p>Response code: 404</p>
                <p>The page you are looking for does not exist.</p>
            </div>
        </>
    )
}