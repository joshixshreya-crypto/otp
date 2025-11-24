import React, { useContext, useState } from "react";
import { OTP_FIELD_LENGTH } from "../utils/constants";
import { verifyOtp } from "./apiClient";
import { SnackbarContext } from "../utils/HandleAlert";
import { useNavigate } from "react-router-dom";

const OtpScreen = () => {
  const [otp, setOtp] = useState([]);
  const navigate = useNavigate();
  const {showSnackbar} = useContext(SnackbarContext)
  const handleChange = (e, index:number) => {
    const otpVal = e.target.value
    setOtp((prev) => {
      
      const next = [...prev];
      console.log("array" , next)
      console.log("otp",otpVal)
      next[index] = otpVal;
      return next;
    });
  };

  const handleSumit = () =>{
    const userid = sessionStorage.getItem("userid");
    const otpValue= Number(otp.join(""));
    console.log("otpPaylad" ,userid , otpValue )
    verifyOtp({userid , otpValue}).then((res)=>{
      showSnackbar("otp verified successfully"  ,"success" )
      navigate("/dashboard")
      console.log("otp verification");
      
    }).catch((e)=>{
        showSnackbar(e?.response?.data?.detail || "Something went wrong","error" );
    })
  }
  return (
    <div>
      <h3>Enter OTP here</h3>
      {Array.from({ length: OTP_FIELD_LENGTH }).map((data, index) => (
        <input
          onChange={(e)=> handleChange(e ,index)}
          key={index}
          maxLength={1}
          style={{
            width: "45px",
            height: "50px",
            textAlign: "center",
            fontSize: "22px",
            border: "2px solid #ccc",
            borderRadius: "8px",
          }}
        ></input>
      ))}
      <button onClick={handleSumit}>Submit</button>
    </div>
  );
};

export default OtpScreen;


