import Head from "next/head";
import Home from "@/components/pages/home/Home";

const IndexPage = () => (
  <>
    <Head>
      <title>geostud · Геолокация студентов</title>
    </Head>
    <Home />
  </>
);

export default IndexPage;
