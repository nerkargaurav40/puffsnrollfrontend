import React, { useEffect, useState } from "react";
import { Row, Col } from "reactstrap";
import { Card, CardBody, CardText, Button } from "reactstrap";
import useJwt from "@src/auth/jwt/useJwt";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useLocation, Navigate, useNavigate } from "react-router-dom";
const MySwal = withReactContent(Swal);
function add() {
  const navigate = useNavigate();
  const [outletData, setOutletData] = useState([]);
  const location = useLocation();
  const data = location.state;
  console.log(data);

  const outletsWithEmptyOutTime = data.filter((outlet) => !outlet.out_time);

  function handleClick(outletID) {
    return MySwal.fire({
      title: "Are you sure?",
      text: "You won't be able to in time now!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-danger ms-1",
      },
      buttonsStyling: false,
    }).then(function (result) {
      console.log(result);
      if (result.value) {
        useJwt
          .addAttendance({
            outlet: outletID.id,
            status: outletID.status,
            date: new Date().toLocaleDateString("en-CA"),
          })
          .then((res) => {
            if (res) {
              let message = "";
              if (outletID.status === "In") {
                message = "You are logged in";
              } else {
                message = "You are logged out";
              }
              MySwal.fire({
                icon: "success",
                title: "Success!",
                text: message,
                customClass: {
                  confirmButton: "btn btn-success",
                },
              });
              navigate("/emp/attendance");
            }
          })
          .catch((err) => {
            console.log(err?.response);
            let message = "";
            let icon = "";
            if (err?.response.status === 404 || err?.response.status === 400) {
              message = err?.response?.data?.[0];
              icon = "error";
            } else if (err?.response.status === 500) {
              message = "You Have Already In To Different Outlets";
              icon = "warning";
            } else {
              message = "";
              icon = "";
            }
            MySwal.fire({
              icon: icon,
              title: "Error!",
              text: message,
              customClass: {
                confirmButton: "btn btn-success",
              },
            });
          });
      } else if (result.dismiss === MySwal.DismissReason.cancel) {
        MySwal.fire({
          title: "Cancelled",
          text: "Your record is safe :)",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-success",
          },
        });
      }
    });
  }
  useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getAllUser();
        setOutletData([...data]);
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);
  return (
    <Row className="match-height">
      {outletData.map((v, k) => {
        const isOutTimeEmpty = outletsWithEmptyOutTime.some(
          (outlet) => outlet.outlet === v.id // Ensure proper comparison
        );

        return (
          <Col xl="4" md="6" xs="12">
            <Card className="card-congratulations-medal">
              <CardBody>
                <h5>{v.outletName}</h5>
                <CardText className="font-small-3">
                  {v.first_name} {v.last_name}
                </CardText>
                <Row>
                  <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                    {isOutTimeEmpty ? (
                      <Button
                        outline
                        color="primary"
                        onClick={() => handleClick({ id: v.id, status: "Out" })}
                      >
                        Out
                      </Button>
                    ) : (
                      <Button
                        className="me-1"
                        color="primary"
                        onClick={() => handleClick({ id: v.id, status: "In" })}
                      >
                        In
                      </Button>
                    )}
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
}

export default add;
