import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import { Authcontext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const { createUser, updateUser } = use(Authcontext);
  const navigate = useNavigate();
  const handleRegi = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const name = e.target.name.value;
    const photoUrl = e.target.photoUrl.value;
    console.log(email, name, photoUrl, password);
    createUser(email, password)
      .then((res) => {
        updateUser(name, photoUrl);
        console.log(res.user);
        toast.success("Account created Successfully");
        navigate("/");
      })
      .catch((err) => console.log(err));
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <p className="font-bold text-center my-3 text-2xl">
          Register your Account
        </p>
        <div className="card-body">
          <form onSubmit={handleRegi}>
            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                placeholder="Name"
                name="name"
              />

              {/* photo */}
              <label className="label">Photo Url</label>
              <input
                type="text"
                className="input"
                placeholder="Photo Url"
                name="photoUrl"
              />
              {/* email  */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="Email"
                name="email"
              />

              {/* Password */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                placeholder="Password"
                name="password"
              />

              <div>
                <label className="label">
                  <input type="checkbox" className="checkbox" />
                  Accept terms and Condition
                </label>
              </div>
              <button className="btn btn-neutral mt-4">Register</button>
            </fieldset>
          </form>
          <p className="text-center">
            Already have an Account?{" "}
            <Link to={"/auth/login"} className={"text-secondary"}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
