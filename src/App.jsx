import { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Modal } from "antd";
import "./App.css";
import axios from "axios";

let api = "http://localhost:3000/data";

const App = () => {
  const [data, setData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  async function getData() {
    try {
      const { data } = await axios.get(api);
      setData(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  const [imag, setImag] = useState("");
  const [text, setText] = useState("");
  const [text2, setText2] = useState("");

  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [title2, setTitle2] = useState("");
  const [idx, setIdx] = useState(null);
  const [modal, setModal] = useState(false);

  async function addUser(newObj) {
    try {
      let { data } = await axios.post(api, newObj);
      getData();
    } catch (error) {}
  }

  async function putTodo(id, user) {
    try {
      let { data } = await axios.put(`${api}/${id}`, user);
      getData();
    } catch (error) {}
  }

  const AddTodo = () => {
    let obj = {
      id: Date.now(),
      image: imag,
      modelPhone: text,
      title: text2,
      complete: false,
    };
    setIsModalOpen(false);
    setText("");
    addUser(obj);
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  async function deletUser(id) {
    try {
      const { data } = await axios.delete(`${api}/${id}`);
      getData();
    } catch (error) {}
  }

  const handleEdit = (elem) => {
    setModal(true);
    setImage(elem.image);
    setTitle(elem.modelPhone);
    setTitle2(elem.title);
    setIdx(elem.id);
  };

  const editTodo = () => {
    let user = {
      image: image,
      modelPhone: title.trim(),
      title: title2.trim(),
      complete: false,
    };

    putTodo(idx, user);
    setModal(false)
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Open Modal
      </Button>

      {data.map((elem) => {
        return (
          <div key={elem.id}>
            <Card sx={{ maxWidth: 345 }}>
              <CardMedia
                sx={{ height: 210 }}
                title="green iguana"
                image={elem.image}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {elem.modelPhone}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {elem.title}
                </Typography>
              </CardContent>
              <CardActions>
                <Button onClick={() => deletUser(elem.id)} size="small">
                  Delete
                </Button>
                <Button onClick={() => handleEdit(elem)} size="small">
                  Edit
                </Button>
              </CardActions>
            </Card>
            <div>
              <Modal
                title="Basic Modal"
                open={isModalOpen}
                onCancel={handleCancel}
              >
                <input
                  value={imag}
                  onChange={(event) => setImag(event.target.value)}
                  className="border-[1px] w-[100%]  rounded-md block"
                  type="text"
                />
                <input
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  className="border-[1px] block w-[100%] rounded-md mt-[12px] mb-[12px]"
                  type="text"
                />
                <input
                  value={text2}
                  onChange={(event) => setText2(event.target.value)}
                  className="border-[1px] w-[100%]  rounded-md"
                  type="text"
                />
                <button onClick={() => AddTodo(text)}>+++</button>
              </Modal>
            </div>
          </div>
        );
      })}
      {modal ? (
        <div className="w-[100%] h-[100%]  bg-[#a9a9a9a8] text-center pt-[20%] absolute z-[100] top-0 m-0">
          <input
            className="border-[1px] block mt-[15px] p-[12px] rounded-md mb-[15px] ml-[32%] w-[33%] border-[#923fc5]"
            value={image}
            onChange={(event) => setImage(event.target.value)}
            type="text"
            name=""
            id=""
          />
          <input
            className="border-[1px] block mt-[15px] p-[12px] rounded-md mb-[15px] ml-[32%] w-[33%] border-[#923fc5]"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            type="text"
            name=""
            id=""
          />
          <input
            className="border-[1px] block mt-[15px] p-[12px] rounded-md mb-[15px] ml-[32%] w-[33%] border-[#923fc5]"
            value={title2}
            onChange={(event) => setTitle2(event.target.value)}
            type="text"
            name=""
            id=""
          />
          <button
            className="border-[1px] w-[222px]   border-[#923fc5] text-[#923fc5] rounded-md ml-3 p-[10px]"
            onClick={editTodo}
          >
            Save
          </button>
        </div>
      ) : null}
    </>
  );
};

export default App;
