import Header from "./components/header/Header";
import NewsList from "./components/NewsList";
import {newsData} from "./utils/data"
import "./style.css";
import { useState } from "react";

export default function App() {
const [news, setNews]= useState(newsData)
  return (
    <>
      <Header />
      <NewsList news={news}/>
      console.log(newsData)
    </>
  );
}




