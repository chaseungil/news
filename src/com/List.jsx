import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  deleteDoc,
  onSnapshot,
  orderBy,
  query,
  doc,
} from "firebase/firestore";

function List() {
  const [selectedId, setSelectedId] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));

    onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));
      setPosts(data);
    });
  }, []);

  const del = async (id) => {
    await deleteDoc(doc(db, "posts", id));
  };

  return (
    <div className="List">
      {posts.map((post, i) => {
        return (
          <div key={i} className="txt">
            <p
              className="title"
              onClick={() => {
                setSelectedId(post.id);
              }}
            >
              {post.title}
            </p>
            <p>
              <span>- {post.createdAt?.toDate().toLocaleString("ko-KR")}</span>
            </p>
            <div className={selectedId === post.id ? "content on" : "content"}>
              <p>{post.content} </p>
              <button
                className="close"
                onClick={() => {
                  setSelectedId(null);
                }}
              >
                X
              </button>
            </div>
            <button
              onClick={() => {
                window.confirm("정말 삭제하시겠습니까?") ? del(post.id) : null;
              }}
            >
              삭제
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default List;
