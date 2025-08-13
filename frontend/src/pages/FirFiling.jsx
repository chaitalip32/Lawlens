// import React, { useReducer, useState, useEffect } from "react";
// import Step1 from "./steps/Step1";
// import Step2 from "./steps/Step2";
// import Step3Review from "./steps/Step3Review";
// import OTPModal from "./OTPModal";
// import SuccessPage from "./SuccessPage";
// import api from "../api";

// const initialState = {
//   // Step1 essentials
//   complainantType: "Victim",
//   complainantName: "",
//   complainantContact: "",
//   complainantEmail: "",
//   crimeType: "",
//   crimeDescription: "",
//   crimeLocationAddress: "",
//   crimeLocationCoordinates: null,
//   // Step2
//   victimName: "",
//   victimGender: "",
//   victimDOB: "",
//   victimContact: "",
//   suspectDetails: "",
//   mediaFiles: [],
//   // Step3
//   stationAssignedName: "",
//   stationAssignedLocation: "",
//   // system
//   firNumber: null,
// };

// function reducer(state, action){
//   switch(action.type){
//     case "UPDATE": return {...state, ...action.payload};
//     case "ADD_FILES": return {...state, mediaFiles: [...state.mediaFiles, ...action.payload]};
//     case "REMOVE_FILE": return {...state, mediaFiles: state.mediaFiles.filter((_,i)=>i!==action.payload)};
//     case "RESET": return initialState;
//     default: return state;
//   }
// }

// export default function FormWizard(){
//   const [state, dispatch] = useReducer(reducer, initialState);
//   const [step, setStep] = useState(1);
//   const [showOTP, setShowOTP] = useState(false);
//   const [otpLoading, setOtpLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [successData, setSuccessData] = useState(null);
//   const [stations, setStations] = useState([]);

//   useEffect(()=>{ // fetch stations
//     api.get("/stations").then(r=>setStations(r.data)).catch(()=>setStations([]));
//   },[]);

//   const goNext = ()=> setStep(s=>Math.min(3, s+1));
//   const goPrev = ()=> setStep(s=>Math.max(1, s-1));

//   const startOtpFlow = async () => {
//     if(!state.complainantEmail) { alert("Email required for OTP"); return; }
//     try{
//       setOtpLoading(true);
//       await api.post("/otp/send", { email: state.complainantEmail });
//       setShowOTP(true);
//     }catch(err){
//       alert(err?.response?.data?.message || "Failed to send OTP");
//     }finally{ setOtpLoading(false); }
//   };

//   const verifyOtpAndSubmit = async (otp) => {
//     try{
//       setSubmitting(true);
//       await api.post("/otp/verify", { email: state.complainantEmail, otp });
//       // after verify submit FIR
//       const formData = new FormData();
//       // attach JSON part
//       const jsonPart = {
//         ...state,
//         reportedDateTime: new Date().toISOString()
//       };
//       formData.append("data", JSON.stringify(jsonPart));
//       // append files
//       state.mediaFiles.forEach((f) => formData.append("media", f));
//       const res = await api.post("/fir/submit", formData, {
//         headers: { "Content-Type": "multipart/form-data" }
//       });
//       const data = res.data;
//       setSuccessData(data);
//       setShowOTP(false);
//       setStep(4); // success
//     }catch(err){
//       alert(err?.response?.data?.message || "Submission failed");
//     }finally{
//       setSubmitting(false);
//     }
//   };

//   if(step === 4 && successData){
//     return <SuccessPage fir={successData} />;
//   }

//   return (
//     <>
//       <div className="progress" role="progressbar" aria-valuenow={step}>
//         <div className={`step ${step>=1?"active":""}`}/> 
//         <div className={`step ${step>=2?"active":""}`}/> 
//         <div className={`step ${step>=3?"active":""}`}/>
//       </div>

//       {step===1 && <Step1 state={state} dispatch={dispatch} onNext={goNext} />}
//       {step===2 && <Step2 state={state} dispatch={dispatch} onNext={goNext} onPrev={goPrev} />}
//       {step===3 && <Step3Review state={state} dispatch={dispatch} onPrev={goPrev} onEdit={()=>setStep(1)} onStartOtp={startOtpFlow} stations={stations} />}

//       {showOTP && <OTPModal onClose={()=>setShowOTP(false)} onVerify={verifyOtpAndSubmit} loading={otpLoading || submitting} />}
//     </>
//   )
// }
