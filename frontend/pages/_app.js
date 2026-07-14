import "@/styles/globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useEffect } from "react";
import { useAtom } from "jotai";
import { userAtom } from "../atoms/authAtoms";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Header />
      <Component {...pageProps} />
      <Footer />
    </>
  );
}