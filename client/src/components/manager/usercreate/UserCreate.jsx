import React, { useContext, useEffect, useRef, useState } from "react";
import axios from "../../../axiosConfig";
import "./UserCreate.css";
import { AppState } from "../../../AppState";
function UserCreate() {
  const usernameDom = useRef();
  const emailDom = useRef();
  const passwordDom = useRef();
  const roleDom = useRef();
  const { user: me } = useContext(AppState);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const filtered = users.filter(
    (u) =>
      (u.username || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase()),
  );

  const load = async () => {
    try {
      const { data } = await axios.get("/users/get");
      setUsers(data.users || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const resetPassword = async (u) => {
    if (!window.confirm(`Reset the password for ${u.username}?`)) return;
    try {
      const { data } = await axios.post(`/users/${u.userid}/resetPassword`);
      window.alert(
        `password reset for ${data.username || u.username}:${data.email || u.email})\n\n + NEW password :\n${data.password}\n\n Give this to the user. The old password no longer works`,
      );
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  async function createUser(e) {
    e.preventDefault();
    const usernameValue = usernameDom.current.value;
    const emailValue = emailDom.current.value;
    const passwordValue = passwordDom.current.value;
    const roleValue = roleDom.current.value;

    if (!usernameValue || !emailValue || !passwordValue || !roleValue) {
      alert("please provide all required info");
      return;
    }

    try {
      const { data } = await axios.post("/users/create", {
        username: usernameValue,
        email: emailValue,
        password: passwordValue,
        role: roleValue,
      });

      console.log("created:", data.msg, data.userid);
      usernameDom.current.value = "";
      emailDom.current.value = "";
      passwordDom.current.value = "";
      roleDom.current.value = "";

      await load();
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Back-end message:", error.response?.data);
      console.log("Error:", error.message);
      alert(error.response?.data?.msg || "Could not create user");
    }
  }
  return (
    <div className="fwrapper">
      <div className="createWrapper">
        <div className="innerWrapper">
          <div className="top">
            <h3>Users & Roles</h3>
          </div>
          <div className="add shadow">
            <div>
              <p className="d-flex gap-2">
                <i className="bi bi-person-plus " />
                <span>Add a person</span>
              </p>
            </div>
            <div className="forms">
              <form className="forms" onSubmit={createUser}>
                <div className="row">
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={usernameDom}
                      type="text"
                      placeholder="Enter username"
                    />
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={emailDom}
                      type="text"
                      placeholder="Enter email"
                    />
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={passwordDom}
                      type="text"
                      placeholder="Enter password"
                    />
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <select ref={roleDom} defaultValue="">
                      <option value="" disabled>
                        Select role
                      </option>
                      <option value="user">user</option>
                      <option value="driver">driver</option>
                      <option value="manager">manager</option>
                    </select>
                  </div>
                  <div className="sub col-12 col-xl-2">
                    <button type="submit">Create Account</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="showall"></div>
        </div>
      </div>

      <div className="AccountList">
        <div className=" inneracc shadow">
          <div className="topacc ">
            <span className="spans">
              <i className="bi bi-people" />
              All account ({filtered.length})
            </span>
            <input
              className=""
              placeholder="Search name or email"
              type="text"
              name=""
              id=""
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="acctable">
            <table className="table">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan="4">loading</td>
                  </tr>
                )}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan="4">No accounts found</td>
                  </tr>
                )}
                {!loading &&
                  filtered.map((u) => (
                    <tr key={u.userid}>
                      <td>{u.userid}</td>
                      <td>
                        {u.username}
                        {u.userid === me.userid && (
                          <span className="you"> you</span>
                        )}
                      </td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>

                      <td>
                        <button onClick={() => resetPassword(u)}>
                          <i className="bi bi-key" />
                          Reset password
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserCreate;
