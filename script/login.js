document.getElementById('login-btn').addEventListener('click', () =>{
   // get the number input
   const usarInput = document.getElementById('user-input')
   const userValue = usarInput.value
   console.log(userValue);
   
   // get the pin
   const userPass = document.getElementById('usar-pass')
   const passValue = userPass.value 
   console.log(passValue);
   
     // match pin and mobile bunver
     if(userValue === 'admin' && passValue === 'admin123'){  alert('Login Successful')
        // window.location.replace('/home.html')
        window.location.assign('home.html')
     }
     else{
        // if fulse ====> alert > return
        alert('Login Unsuccessful')
        return
     }
     
     
 
})