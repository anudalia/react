import { useState } from "react";
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  Form,
  FormControl,
  Container,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function ToDoApp() {
  const [showErrorMessage, SetShowErrorMEssage] = useState(false);
  const [task, setTask] = useState("");
  const location = useLocation();
  const [tasks, setTasks] = useState(
    location?.state?.tasks?.length > 0 ? location?.state?.tasks : []
  );

  const [completedTasks, SetCompletedTasks] = useState(
    location?.state?.completedTasks?.length > 0
      ? location?.state?.completedTasks
      : []
  );

  function handleSubmit(event) {
    event.preventDefault();
    if (task.length > 2) {
      setTasks([...tasks, task]);
      setTask("");
    } else {
      SetShowErrorMEssage(true);
      setTimeout(() => {
        SetShowErrorMEssage(false);
      }, 3000);
    }
  }

  function handleChange(event) {
    setTask(event.target.value);
  }

  function showTasks() {
    console.log(tasks);
  }

  const navigate = useNavigate();

  function goToView() {
    navigate("/view", {
      state: {
        tasks: tasks,
        completedTasks: completedTasks,
      },
    });
  }
  return (
    <div>
      <Container>
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center">
            <h1 onClick={showTasks}>ToDoApp</h1>
            <Button className="bi-list" onClick={goToView}>
              <sup>{tasks.length}</sup>
            </Button>
          </CardHeader>
          <CardBody>
            {showErrorMessage && (
              <span
                style={{ color: "red", fontWeight: "bolder", fontSize: "12px" }}
              >
                Invalid Task..!!
              </span>
            )}
            <Form className="btn btn-group w-100" onSubmit={handleSubmit}>
              <FormControl
                className="btn btn-light text-start"
                placeholder="Enter task to be added"
                name="newTask"
                onChange={handleChange}
                value={task}
                list="taskList"
                autoComplete="off"
              />
              <datalist id="taskList">
                <option value="Drink Water"> Drink Water</option>
                <option value="Have Food"> Have Food</option>
                <option value="Have Medicine"> Have Medicine</option>
                <option value="Wash Car"> Wash Car </option>
                <option value="Wash Clothes"> Wash Clothes</option>
              </datalist>
              <Button className=" btn btn-success col-1" type="submit">
                Add
              </Button>
            </Form>
          </CardBody>
        </Card>
      </Container>
    </div>
  );
}

export default ToDoApp;
