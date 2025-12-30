import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// ** Custom Hooks
import { useSkin } from "@hooks/useSkin";
import useJwt from "@src/auth/jwt/useJwt";

import { fakeUserData } from "./temp/fakeDb";

import themeConfig from "@configs/themeConfig";

// ** Third Party Components
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import {
  Facebook,
  Twitter,
  Mail,
  GitHub,
  HelpCircle,
  Coffee,
  X,
} from "react-feather";
// ** Actions
import { handleLogin } from "@store/authentication";
// ** Context
import { AbilityContext } from "@src/utility/context/Can";
// ** Custom Components
import Avatar from "@components/avatar";
import InputPasswordToggle from "@components/input-password-toggle";
// ** Utils
import { getHomeRouteForLoggedInUser, getUserAbility } from "@utils";
// ** Reactstrap Imports
import {
  Row,
  Col,
  Form,
  Input,
  Label,
  Alert,
  Button,
  CardText,
  CardTitle,
  FormFeedback,
  UncontrolledTooltip,
} from "reactstrap";
// ** Illustrations Imports
import illustrationsLight from "@src/assets/images/pages/login-v2.svg";
import illustrationsDark from "@src/assets/images/pages/login-v2-dark.svg";
// ** Styles
import "@styles/react/pages/page-authentication.scss";

const useType = {
  0: "Tester",
  1: "Admin",
  2: "Production",
  3: "Account",
  4: "Outlet",
  5: "Store",
};
// Mobile VErification Model
// import LoginVerificationModel from "./LoginVerificationModel";
const ToastContent = ({ t, name, role }) => {
  return (
    <div className="d-flex">
      <div className="me-1">
        <Avatar size="sm" color="success" icon={<Coffee size={12} />} />
      </div>
      <div className="d-flex flex-column">
        <div className="d-flex justify-content-between">
          <h6>{name}</h6>
          <X
            size={12}
            className="cursor-pointer"
            onClick={() => toast.dismiss(t.id)}
          />
        </div>
        <span>
          You have successfully logged in as an {role} user to Vuexy. Now you
          can start to explore. Enjoy!
        </span>
      </div>
    </div>
  );
};
const defaultValues = {
  password: "admin",
  loginEmail: "admin@admin.com",
};
const Login = () => {
  // ** Hooks
  const { skin } = useSkin();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const ability = useContext(AbilityContext);
  const [openOTPModel, setopenOTPModel] = useState(false);
  const [token, setToken] = useState(null);
  const [BEError, setBEError] = useState("");
  const [errorBe, setErrorBe] = useState("");
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const source = skin === "dark" ? illustrationsDark : illustrationsLight;
  const onSubmit = (data) => {
    const { loginEmail: email, password } = data;

    if (email == "test@gmail.com" && password == "test@123") {
      const { ability: access } = fakeUserData;
      ability.update(access);
      dispatch(handleLogin(fakeUserData));
      navigate(getHomeRouteForLoggedInUser(1));
      return;
    }
    console.log(data);

    if (Object.values(data).every((field) => field.length > 0)) {
      data.preventDefault;
      useJwt
        .login({ email: data.loginEmail, password: data.password })
        .then((res) => {
          console.log(res);

          if (res.status === 200) {
            const userDetails = res?.data;
            let access = getUserAbility(res.data.user.user_type);
            //let access = getUserAbility(res.data.user.role);
            const data = {
              ...userDetails,
              accessToken: res.data.access,
              refreshToken: res.data.refresh,
              ability: access,
            };
            console.log({ data });
            ability.update(access);
            dispatch(handleLogin(data));
            /*  setopenOTPModel(true); */
            /* setToken(res.data.token); */
            // /order/manage
            navigate(getHomeRouteForLoggedInUser(res.data.user.user_type));
            /*  const data = {
              ...res.data.userData,
              accessToken: res.data.token,
              refreshToken: res.data.refreshToken,
            };
            dispatch(handleLogin(data)); */
          }
        })
        .catch((err) => {
          console.log(err);

          if (err && err.response && err.response.status === 403) {
            let res_data = err.response.data;
            setBEError(res_data.detail);
          }
          console.log(err?.response?.status);

          if (err?.response?.status === 400) {
            setErrorBe(err?.response?.data?.detail[0]);
          }
          if (err?.response?.status === 403) {
            setErrorBe(err?.response?.data?.message);
          }
        });
    } else {
      for (const key in data) {
        if (data[key].length === 0) {
          setError(key, {
            type: "manual",
          });
        }
      }
    }
  };
  return (
    <div className="auth-wrapper auth-cover">
      <Row className="auth-inner m-0">
        <Link className="brand-logo" to="/" onClick={(e) => e.preventDefault()}>
          <img
            src={themeConfig.app.appLogoImage}
            alt="logo"
            style={{ maxWidth: "190px" }}
          />
        </Link>
        <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
          {/* <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
            <img className="img-fluid" src={source} alt="Login Cover" />
          </div> */}
        </Col>
        <Col
          className="d-flex align-items-center auth-bg px-2 p-lg-5"
          lg="4"
          sm="12"
        >
          <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
            <CardTitle tag="h2" className="fw-bold mb-1">
              Welcome to{" "}
              <img
                src={themeConfig.app.appLogoImage}
                alt="logo"
                style={{ maxWidth: "140px" }}
              />
            </CardTitle>
            {/* <CardText className="mb-2">
              Please sign-in to your account and start the adventure
            </CardText> */}
            <Form
              className="auth-login-form mt-2"
              onSubmit={handleSubmit(onSubmit)}
            >
              <p className="fw-bolder text-danger">{BEError || errorBe} </p>
              <div className="mb-1">
                <Label className="form-label" for="login-email">
                  Email
                </Label>
                <Controller
                  id="loginEmail"
                  name="loginEmail"
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type="email"
                      placeholder="john@example.com"
                      invalid={errors.loginEmail && true}
                      {...field}
                    />
                  )}
                />
                {errors.loginEmail && (
                  <FormFeedback>{errors.loginEmail.message}</FormFeedback>
                )}
              </div>
              <div className="mb-1">
                <div className="d-flex justify-content-between">
                  <Label className="form-label" for="login-password">
                    Password
                  </Label>
                  {/* <Link to="/forgot-password">
                    <small>Forgot Password?</small>
                  </Link> */}
                </div>
                <Controller
                  id="password"
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <InputPasswordToggle
                      className="input-group-merge"
                      invalid={errors.password && true}
                      {...field}
                    />
                  )}
                />
              </div>
              {errors.password ? (
                <FormFeedback>{errors.password.message}</FormFeedback>
              ) : null}
              <Button type="submit" color="primary" block>
                Sign in
              </Button>
            </Form>
            {/* <p className="text-center mt-2">
              <span className="me-25">New on our platform?</span>
              <Link to="/register">
                <span>Create an account</span>
              </Link>
            </p> */}
          </Col>
        </Col>
      </Row>
      {/* <LoginVerificationModel isOpen=
      {openOTPModel} token={token} /> */}
    </div>
  );
};
export default Login;
