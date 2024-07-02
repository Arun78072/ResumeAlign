import Layout from "@/components/Layouts";
import "@/styles/globals.css";
import { ToastContainer } from "react-toastify";
import { SessionProvider } from "next-auth/react";
import { baseUrl } from "@/utils"; // Assuming you have baseUrl defined somewhere

// Import react-toastify CSS
import "react-toastify/dist/ReactToastify.css";

export default function App({ Component, pageProps }) {
  return (
    <SessionProvider session={pageProps.session}>
      <Layout>
        <Component {...pageProps} />
        <ToastContainer
          position="top-center"
          autoClose={2000}
          hideProgressBar={true}
          pauseOnHover={false}
          closeOnClick
          newestOnTop={false}
          draggable
          draggablePercent={60}
          rtl={false}
          limit={3}
        />
      </Layout>
    </SessionProvider>
  );
}
