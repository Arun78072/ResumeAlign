import Layout from "@/components/Layouts";
import "@/styles/globals.css";
import { baseUrl } from "@/utils";
import { SessionProvider } from "next-auth/react";

export default function App({ Component, pageProps }) {
  return (
    <SessionProvider session={pageProps.session} >
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </SessionProvider>
  );
}
