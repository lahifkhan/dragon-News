import { Link, useLocation, useNavigate } from "react-router";
import { Authcontext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { use } from "react";

const LogIn = () => {
  const { logInUser } = use(Authcontext);
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location);

  const handleLogIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    logInUser(email, password).then((res) => {
      console.log(res.user);
      toast.success("Login Successfully");
      {
        location.state ? navigate(location.state) : navigate("/");
      }
    });
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <p className="font-bold text-center my-3 text-2xl">
          Login your account
        </p>
        <div className="card-body">
          <form onSubmit={handleLogIn}>
            <fieldset className="fieldset">
              {/* email */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="Email"
                name="email"
              />

              {/* password */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                placeholder="Password"
                name="password"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
          </form>

          <p className="text-center">
            Don't have an Account?{" "}
            <Link to={"/auth/register"} className={"text-secondary"}>
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
