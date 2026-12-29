import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

import List from "./List";

function Qna() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // 새로고침 막기
    await addDoc(collection(db, "posts"), {
      title,
      content,
      createdAt: serverTimestamp(), // 서버 시간
    }); // db에 저장하는 부분
    setTitle("");
    setContent("");
  };

  return (
    <div className="board02">
      <h5>Q&A</h5>
      <List />
      <Form onSubmit={handleSubmit} className="box">
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>제목</Form.Label>
          <Form.Control
            className="formBox"
            type="text"
            placeholder="제목을 입력해 주세요"
            value={title}
            onChange={(e) => {
              return setTitle(e.target.value);
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>내용</Form.Label>
          <Form.Control
            className="formBox"
            as="textarea"
            rows={3}
            value={content}
            onChange={(e) => {
              return setContent(e.target.value);
            }}
          />
        </Form.Group>
        <Button className="btn" variant="primary" type="submit">
          글쓰기
        </Button>
      </Form>
    </div>
  );
}

export default Qna;
