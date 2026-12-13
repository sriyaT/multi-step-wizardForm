import {useState} from "react";


export default function App() {

  const[step, setStep] = useState(1);
  const[submit, setSubmit] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name] : value
    }))
  }

  const handleSubmit = () => {
    setSubmit(true);
  }
  if(submit){
    return(
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Form Submitted Successfully!!</h2>
          <p>Thank you, {formData.name}.</p>
        
        </div>
    )
  }

  return (
    <div style={{padding:"20px"}}>
      <h1>Multi-Step Wizard</h1>
      <p>Step {step} of 3</p>
    <div style={{border: "1px solid black ", minHeight:"300px", padding:"20px"}}>
      {
        step === 1 && 
        <div>
          <div>
            <label>Name </label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} />
          </div>
          <div>
          <label>Email </label>
          <input type="text" name="email" value={formData.email} onChange={handleChange} />
        </div>
      </div>
      }
      {
        step === 2 && 
        <div>
          <div>
            <label>Address </label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} />
          </div>
          <div>
          <label>City </label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} />
        </div>
      </div>
      }
       {step === 3 && 
        <div>
          
            <p>Name: {formData.name} </p>
            <p>Email: {formData.email} </p>
            <p>Address: {formData.address} </p>
            <p>City: {formData.city} </p>
            
      </div>
      }
      
    </div>
    <div>
       { step > 1 && <button onClick={(e) => setStep((prev) => prev - 1)}>Back</button>}
       { step < 3 && <button onClick={(e) => setStep((prev) => prev + 1)}>Next</button>}
       { step === 3 && <button onClick={handleSubmit}>Submit</button>}
      </div>
    </div>

  );
}
