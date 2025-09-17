

import { useState } from 'react';
function App() {
  const [name,setName] = useState("")
  const [todoList,seTodolist] = useState([])
  const [coLor,setColor] = useState("")
  const [productList,setproductList] = useState([])
  const [total,setTotal] = useState(0)
  const [like,setLike] = useState(0)
  const [like1,setLike1] = useState(0)
  const [like2,setLike2] = useState(0)
  const [dislike,setDislike] = useState(0)
  const [dislike1,setDislike1] = useState(0)
  const [dislike2,setDislike2] = useState(0)
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const quiz = [
    { question: "ReactJS dùng để làm gì?", option: ["Mobile App","Web UI","Hệ điều hành","Cơ sở dữ liệu"], ans: "Web UI" },
    { question: "useState dùng để làm gì?", option: ["Tạo component","Quản lý state","Render UI","Kết nối API"], ans: "Quản lý state" },
    { question: "ReactJS là thư viện của?", option: ["Google","Facebook","Microsoft","Apple"], ans: "Facebook" }
  ];
  const addtoDo = () => {
    if (name.trim() !== "") {
      seTodolist([...todoList,name])
      setName("")
    }
  }
  const deleTe = (name) => {
    seTodolist(todoList.filter(element => element != name))
  }
  const themSanpham = (proDuct) => {
      setproductList([...productList,proDuct])
      setTotal(total + proDuct.price)
  }
  
 const handleAnswer = (option) => {
    if(option === quiz[current].ans) setScore(score + 1);

    if(current + 1 < quiz.length){
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  }
  return (
    <div className="App">
      <div className='to-do-list'>
            <div>Bài 1</div>
            <input type='text' value={name} onChange={(e) => setName(e.target.value)} placeholder='Nhập công việc' /> <button onClick={addtoDo}>Thêm</button>
            <ul>
              {todoList.map((todoList) => (
                <li  >{todoList} <button onClick={() => deleTe(todoList)} >Xóa</button> </li>
              ))}
            </ul>
      </div>
      <div className='color'>
        <div>Bài 2: Bộ chọn màu: </div>
        <div><button onClick={() => {setColor("red")}}>Đỏ</button><button onClick={() => {setColor("blue")}}>Xanh</button><button onClick={() => {setColor("yellow")}}>Vàng</button></div>
        <div style={{width: 100, height: 100,backgroundColor : coLor , marginTop : 10, border: "1px solid black" }}>
           
        </div>
      </div>
      
      <div className='GioHang'>
            <div>Bài 3</div>
            <div>Sản Phẩm</div>
            <div>Sách - 10000₫<button onClick={() => themSanpham({name : "Sách - 10000₫", price:10000 })}>Thêm vào giỏ</button></div>
            <div>Bút - 5000₫<button onClick={() => themSanpham({name : "Bút - 5000₫", price : 5000})} >Thêm vào giỏ</button></div>
            <div>Vở - 7000₫ <button onClick={() => themSanpham({name : "Vở - 7000₫",price : 7000})}>Thêm vào giỏ</button></div>
            <div className='listpro'>
              <ul>
                {productList.map((proDuct) => (
                  <li>{proDuct.name}</li>
                ))}
              </ul>
            </div>
            <div className='total'>
              {total}đ
            </div>
      </div>
          <div className='like'>
                <div> Bài 4</div>
                <div style={{ width : 800, height : 80, border : "1px solid gray", padding : "10px", marginBottom : "10px"}} ><p>Học ReactJS có khó không?</p><button onClick={() => setLike(like +1)} >👍 {like}</button><button onClick={() => setDislike(dislike+1)}>👎 {dislike}</button></div>
                <div style={{ width : 800, height : 80, border : "1px solid gray", padding : "10px", marginBottom : "10px"}} ><p>Học ReactJS có khó không?</p><button onClick={() => setLike1(like1 +1)} >👍 {like1}</button><button onClick={() => setDislike1(dislike1+1)}>👎 {dislike1}</button></div>
                <div style={{ width : 800, height : 80, border : "1px solid gray", padding : "10px", marginBottom : "10px"}} ><p>Học ReactJS có khó không?</p><button onClick={() => setLike2(like2 +1)} >👍 {like2}</button><button onClick={() => setDislike2(dislike2+1)}>👎 {dislike2}</button></div>
                
          </div>
      <div className="quizz">
        <div>Bài 5</div>
        {!showResult ? (
          <div style={{border:"1px solid gray", padding:10, width:400}}>
            <p>{quiz[current].question}</p>
            {quiz[current].option.map((opt) => (
              <button 
                key={opt} 
                onClick={() => handleAnswer(opt)} 
                style={{display:"block", margin:"5px 0"}}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <h3>Đã trả lời xong!</h3>
            <p>Tổng số câu đúng: {score} / {quiz.length}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
