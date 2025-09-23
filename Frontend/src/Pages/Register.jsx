import React from 'react'

const Register = () => {
  
  return (
    <div className="container ">
      <div
        className="row  d-flex align-items-center "
        style={{ height: "90vh" }}
      >
        <div className="col-4 mx-auto bg-info">
          <form action="" className="">
            <div className="form-floating my-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputName"
                placeholder="name@example.com"
                name="name"
                // value={name}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputName">Name</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputEmail"
                placeholder="name@example.com"
                name="email"
                // value={email}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputEmail">Email</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputAge"
                placeholder="name@example.com"
                name="age"
                // value={age}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputAge">Age</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputAddress"
                placeholder="name@example.com"
                name="address"
                // value={address}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputAddress">Address</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control"
                id="floatingInputPassword"
                placeholder="name@example.com"
                name="password"
                // value={address}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputPassword">Password</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputConfirmPassword"
                placeholder="name@example.com"
                name="password"
                // value={address}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputConfirmPassword">
                ConfirmPassword
              </label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="file"
                className="form-control"
                id="floatingInputPhoto"
                placeholder="name@example.com"
                name="file"
                // value={address}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputPhoto">
                Photo
              </label>
            </div>
            <div className="text-center">
              <button
                type="button"
                className="btn btn-success"
                // onClick={handleAdd}
              >
                SignUP
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register