const Login=()=>{
  return(
    <div> 
   <label htmlFor="Email">Email:</label>
      <input type="Email" name="Email" placeholder="Enter you Email"/><br />
       <label htmlFor="password">password:</label>
      <input type="password" name="password" placeholder="Enter you password"/><br />
      <input type="button" value="login" />
    </div>
  ) 
}
export default Login