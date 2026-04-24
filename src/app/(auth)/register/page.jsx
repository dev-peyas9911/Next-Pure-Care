import Container from "@/components/shared/Container";
import React from "react";

const RegisterPage = () => {
  return (
    <Container>
      <div className="flex flex-col justify-center items-center gap-10 text-primary">
        <div>
          <h2 className="text-3xl py-3 px-4">Create your account</h2>
        </div>

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mb-10">
          <div className="card-body">
            <fieldset className="fieldset">
              <label className="label text-primary">Name</label>
              <input type="text" className="input" placeholder="Name" />
              <label className="label text-primary">Photo</label>
              <input type="text" className="input" placeholder="PhotoUrl" />
              <label className="label text-primary">Email</label>
              <input type="email" className="input" placeholder="Email" />
              <label className="label text-primary">Password</label>
              <input type="password" className="input" placeholder="Password" />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default RegisterPage;
