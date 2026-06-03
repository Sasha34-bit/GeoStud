import type { AppProps } from "next/app";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import "leaflet/dist/leaflet.css";
import "@/styles/globals.css";

const App = ({ Component, pageProps }: AppProps) => (
  <ThemeProvider>
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  </ThemeProvider>
);

export default App;
