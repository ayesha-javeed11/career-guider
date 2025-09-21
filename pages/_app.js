// pages/_app.js
import "../styles/globals.css";
import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot"; // ⬅️ Import Chatbot

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Next-Gen Career Advisor</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Main content */}
        <main className="flex-grow">
          <Component {...pageProps} />
        </main>

        {/* Footer */}
        <Footer />

        {/* Chatbot (always visible in bottom-right) */}
        <Chatbot />
      </div>
    </>
  );
}

export default MyApp;
