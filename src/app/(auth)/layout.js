export default function AuthLayout({ children }) {
    return (
        <html>
        <body>
            <header>
                <p>Marketing Header</p>
            </header>
            {children}
            <footer>
                <p>Marketing Footer</p>
            </footer>
        </body>
    </html>
    )
}
