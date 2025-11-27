import { useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Container,
  Button,
  Table,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function ToDoTable() {
  const navigate = useNavigate();
  const location = useLocation();

  function goToApp() {
    navigate("/", {
      state: {
        tasks: tasks,
        completedTasks: completedTasks,
      },
    });
  }

  const [tasks, setTasks] = useState(
    location?.state?.tasks?.length > 0 ? location?.state?.tasks : []
  );

  const [completedTasks, setCompletedTasks] = useState(
    location?.state?.completedTasks?.length > 0
      ? location?.state?.completedTasks
      : []
  );

  function handleDone(task, index) {
    if (completedTasks.includes(index)) {
      setCompletedTasks(completedTasks.filter((taskIndex) =>taskIndex !== index));
    } else {
      setCompletedTasks([...completedTasks, index]);
    }
  }

  function handleDelete(dtask){
    setTasks(tasks.filter((task)=>task !==dtask));

  }

  return (
    <>
      <div>
        <Container className="w-75">
          <Card>
            <CardHeader className="d-flex align-items-center">
              <Button
                className="btn-sm btn-warning bi-arrow-left me-3"
                onClick={goToApp}
              ></Button>
              <h1>View Tasks Here</h1>
            </CardHeader>
            <CardBody>
              <Table bordered hover striped responsive>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Tasks</th>
                    <th style={{ width: "170px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task, index) => {
                    return (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{task}</td>
                        <td className="d-flex justify-content-between">
                          <Button
                            className={
                              completedTasks.includes(index)
                                ? "btn-success bi-check2-circle btn-sm"
                                : "btn-warning bi-circle btn-sm"
                            }
                            onClick={() => handleDone(tasks, index)}
                          ></Button>
                          <Button className="bi-pencil btn-sm"></Button>
                          <Button className="btn-danger bi-trash btn-sm" onClick={()=> handleDelete(task)}></Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </CardBody>
          </Card>
        </Container>
      </div>
    </>
  );
}

export default ToDoTable;