import { useState } from "react";

function Signup() {

  const [from, setFrom] = useState({
    name: "",
    email: "",
    password: "",
    repassword: ""
  });

  const HandleSubmit = () => {

    if (
      from.password === "" ||
      from.name === "" ||
      from.repassword === "" ||
      from.email === ""
    ) {
      return alert("Fill all input");
    }

    if (!from.email.includes("@")) {zcxssa
      return alert("Not valid email");
    }

    if (from.password !== from.repassword) {
      return alert("Password not match");
    }

    localStorage.setItem("user", JSON.stringify(from));

    alert("Signup Success");
  };

  return (
    <div>

      <input
        type="text"
        placeholder="Name"
        value={from.name}
        onChange={(e) =>
          setFrom({
            ...from,
            name: e.target.value
          })
        }
      />
      <br />

      <input
        type="email"
        placeholder="Email"
        value={from.email}
        onChange={(e) =>
          setFrom({
            ...from,
            email: e.target.value
          })
        }
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={from.password}
        onChange={(e) =>
          setFrom({
            ...from,
            password: e.target.value
          })
        }
      />
      <br />

      <input
        type="password"
        placeholder="Retype password"
        value={from.repassword}
        onChange={(e) =>
          setFrom({
            ...from,
            repassword: e.target.value
          })
        }
      />
      <br />

      <button onClick={HandleSubmit}>Submit</button>

    </div>
  );
}

export default Signup;