export const validation =(email,password)=>{
    const emailV=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const passV = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])(?=.*[^\s])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

    if(!emailV) return "email not valid";
    if(!passV) return "passowrd not valid"
    return null;

}