
import "./globals.css";

import "@fortawesome/fontawesome-free/css/all.min.css";
export const metadata = {
  title: "Cafe Parsa",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
       dir="rtl"
      className={`h-full antialiased`}
    >
  
      <body className="min-h-full flex flex-col">

      {children}

      </body>
    </html>
  );
}
 