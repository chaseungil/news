import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Board from "./Board";
import Qna from "./Qna";

function News() {
  return (
    <div className="wrap">
      <div>
        <h2>오늘의 뉴스</h2>
        <div className="gnb">
          <Link to="/">
            <button>일반</button>
          </Link>
          <Link to="/business">
            <button>경제</button>
          </Link>
          <Link to="/technology">
            <button>기술</button>
          </Link>
          <Link to="/entertainment">
            <button>연애</button>
          </Link>
          <Link to="/sports">
            <button>스포츠</button>
          </Link>
          <Link to="/Q&A">
            <button className="qa">Q&A</button>
          </Link>
        </div>
      </div>
      <div className="board">
        <Routes>
          <Route path="/" element={<Board category="general" />}></Route>
          <Route
            path="/business"
            element={<Board category="business" />}
          ></Route>
          <Route
            path="/technology"
            element={<Board category="technology" />}
          ></Route>
          <Route
            path="/entertainment"
            element={<Board category="entertainment" />}
          ></Route>
          <Route path="/sports" element={<Board category="sports" />}></Route>
          <Route path="/Q&A" element={<Qna />}></Route>
        </Routes>
      </div>
    </div>
  );
}

export default News;
