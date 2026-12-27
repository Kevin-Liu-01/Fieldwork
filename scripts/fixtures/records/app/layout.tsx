import Script from 'next/script';
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}
    <Script src="http://127.0.0.1:19087/overlay.js"/>
  </body></html>;
}
