const Registration=()=>{
  return(
    <div>

<div>
  <form action="">
    <div>
      <label htmlFor="firstname">firstname:</label>
      <input type="text" name="firstname" placeholder="Enter you fname"/><br />
    </div>
     <div>
      <label htmlFor="lastname">lastname:</label>
      <input type="text" name="lastname" placeholder="Enter you lname"/><br />
    </div>
     <div>
      <label htmlFor="Email">Email:</label>
      <input type="Email" name="Email" placeholder="Enter you Email"/><br />
    </div>
     <div>
      <label htmlFor="password">password:</label>
      <input type="password" name="password" placeholder="Enter you password"/><br />
    </div>
    <input type="button" value="Registration" />
  </form>
</div>

    </div>
  )
}
export default Registration