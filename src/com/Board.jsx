import { useEffect, useState } from "react";

function Board({ category }) {
  const [news, setNews] = useState([]);
  // const API_KEY = import.meta.env.VITE_APIKEY;
  const API_KEY = "505ca04829fba34ed28a25a27b3268e4";

  const getNews = async () => {
    const response = await fetch(
      `https://gnews.io/api/v4/top-headlines?category=${category}&lang=ko&apikey=${API_KEY}`,
    );
    const data = await response.json();
    setNews(data.articles);
  };
  useEffect(() => {
    getNews();
  }, [category]);
  return (
    <ul className="cards">
      {news.map((item) => {
        return (
          <li>
            <p>{item.title}</p>
            <a href={item.url} target="_blank">
              자세히 보기
            </a>
            <img src={item.image} alt={item.title} />
          </li>
        );
      })}
    </ul>
  );
}

export default Board;
