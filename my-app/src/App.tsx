import { useContext, useEffect, useState } from "react";
import { getCredentials, postCredentials } from "./api/apiClient";
import { SnackbarContext } from "./utils/HandleAlert";
import { useNavigate } from "react-router-dom";



const Login = () => {
  const {showSnackbar} = useContext(SnackbarContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState([
    {
      key: "username",
      value: "",
      label: "User Name",
      placeholder: "enter username ..",
    },
    {
      key: "email",
      value: "",
      label: "Email",
      placeholder: "enter email ..",
    },
    {
      key: "password",
      value: "",
      label: "Password",
      placeholder: "enter password ..",
    },
  ]);

  useEffect(() => {
    getCredentials()
      .then((res) => {
        console.log(res);
      })
      .catch((e) => {
        console.log(e);
      })
      .finally(() => {});
  },[]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = formData.reduce((acc, data) => {
      acc[data.key] = data.value;
      return acc;
    }, {});
    
    postCredentials(payload)
      .then((res) => {
        console.log("bleh",res.data.data);
        sessionStorage.setItem("userid" ,res.data.data )
        console.log("navigaete")
        navigate("/otp-screen")
        
      })
      .catch((e) => {
         showSnackbar(e?.response?.data?.detail || "Something went wrong","error" );
      })
      .finally(() => {
        console.log("finally called")
      });
  };

  const handleChange = (index: number, newValue: string) => {
    const updated = [...formData];
    updated[index].value = newValue;
    setFormData(updated);
  };

  return (
    
    <form onSubmit={handleSubmit}>
      {formData.map((data, index) => {
        return (
          <div>
            <input
              placeholder={data.placeholder}
              value={data.value}
              onChange={(e) => handleChange(index, e.target.value)}
            ></input>
          </div>
        );
      })}
      <button>submit</button>
    </form>
  
  );
};
export default Login;
