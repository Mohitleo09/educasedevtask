import './globals.css'

export const metadata = {
    title: 'devtask',
    description: 'Welcome to PopX',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@200&display=swap" rel="stylesheet" />
            </head>
            <body style={{ fontFamily: 'Rubik', fontWeight: '200' }}>{children}</body>
        </html>
    )
}
