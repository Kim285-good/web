<<<<<<< HEAD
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
=======
"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import "./styles.css";

// export const metadata = {
//   title: "나의 웹 - 인증",
//   description: "인증 레이아웃",
// };

const navLinks = [
    {
        name: 'Register', href: '/register'
    },
    {
        name: 'Login', href: '/login'
    },
    {
        name: 'Forgot Password', href: '/forgot-password'
    },
]

export default function AuthLayout({ children }) {
    const pathname = usePathname();
  return (
   <html>
    <body>
        {navLinks.map((link) => {
            const isActive = pathname === link.href ||
              (pathname.startsWith(link.href) && link.href !== '/');
            return (
              <Link key={link.href} href={link.href} className={isActive ? "font-bold mr-4": "text-blue-500 mr-4"}>
                {link.name}
              </Link>
            );
        })}
    </body>
   </html>
  );
}
>>>>>>> 6157126f1a64e9f51f952e3f487102e6aedbbe83
