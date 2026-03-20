import { useState ,useRef} from "react";

const OTPInput=({length=4,onComplete})=>{

    const [otp,setOtp]=new useState(new Array(length).fill(""))
    const ref=useRef([])
    const handleChange=(value,index)=>{
        if (!/^[0-9]?$/.test(value)) return;
        const newotp=[...otp]
        newotp[index]=value
        setOtp(newotp)

        if(value && index<length-1){
            ref.current[index+1].focus()
        }

        if(newotp.every((digit)=> digit!=="")){
            onComplete(newotp.join(""))
        }
    }
    const handleKeyDown=(e,index)=>{
        if(e.key==="ArrowLeft" && index>0){
            ref.current[index-1].focus()
        }

        if(e.key==="ArrowRight" && index<length-1){
            ref.current[index+1].focus()
        }

        if (e.key === "Backspace" ) {
           if(otp[index]!==""){
            const newotp=[...otp]
            newotp[index]=""
            setOtp(newotp)
            ref.current[index-1].focus()
           }else{
            const newOtp = [...otp];
            newOtp[index - 1] = "";
            setOtp(newOtp);
            ref.current[index - 1].focus();
           }
          }

    }
    const handlePaste=(e)=>{
        const data=e.clipboardData.getData("text").trim()
        if(!/^[0-9]+/.test(data)) return

        const realDataArray=data.slice(0,length).split("")
        const newotp=[...otp]
        realDataArray.forEach((data,idx)=>{
            newotp[idx]=data
        })
        setOtp(newotp)
    }
    return (
        <div style={{display:"flex",gap:"10px"}} onPaste={(e)=>handlePaste(e)}>
            {
                otp.map((digit,index)=>(
                    <input type="text" inputMode="numeric" value={digit} style={{
                        width: "50px",
                        height: "60px",
                        textAlign: "center",
                        fontSize: "20px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                      }}
                      onChange={(e)=>{
                        handleChange(e.target.value,index)
                      }}
                      ref={(el)=> ref.current[index]=el}
                      onKeyDown={(e)=>{
                        handleKeyDown(e,index)
                      }}/>
                      
                ))
            }
        
        </div>
    )
}

const Otp=()=>{
    // const [otp,setOtp]=useState({
    //     num1:0,
    //     num2:0,
    //     num3:0,
    //     num4:0
    // })
    // const newOtp=String(otp.num1)+String(otp.num2)+String(otp.num3)+String(otp.num4)
    // console.log(Number(newOtp))
    // return (
    //     <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
    //     <div style={{display:"flex",
    //         justifyContent:"center",
    //         alignItems:"center",
    //         width:"70vw",
    //         border:"1px solid black",
    //         padding:"10px",
    //         height:"30vh"}}>
    //     <div style={{display:"flex" , gap:"10px"}}>
    //     <input type="number" style={{width:"10vw",height:"20vh"}} value={otp.num1} onChange={(e)=>{
    //         setOtp(prev=>({
    //             ...prev,
    //             num1:e.target.value
    //         }))
    //     }}/>
    //     <input type="number" style={{width:"10vw"}} value={otp.num2} onChange={(e)=>{
    //         setOtp(prev=>({
    //             ...prev,
    //             num2:e.target.value
    //         }))
    //     }} />
    //     <input type="number" style={{width:"10vw"}} value={otp.num3} onChange={(e)=>{
    //         setOtp(prev=>({
    //             ...prev,
    //             num3:e.target.value
    //         }))
    //     }}/>
    //     <input type="number" style={{width:"10vw"}} value={otp.num4} onChange={(e)=>{
    //         setOtp(prev=>({
    //             ...prev,
    //             num4:e.target.value
    //         }))
    //     }}/>
    //     </div>
    //     </div>
    //     </div>
    // )

    const handleComplete=(otp)=>{
        console.log('asa',otp)
    }

        return (
            <div style={{
                display:"flex",
                justifyContent:"center",
                alignItems:"center"
            }}>
            <div style={{padding:"30px",
                border:"1px solid #ccc",
                borderRadius: "8px",
                }}>
            <h4>
            Please Enter the OTP to proceed
            </h4>
            <OTPInput length={4} onComplete={handleComplete} />
            </div>
            </div>
        )

}

export default Otp;