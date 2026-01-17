let loginpage=(e)=>{
    e.preventDefault()

    let user = e.target[0]
    let pass = e.target[1]

    let credentials={
        username:"navidahmmed@gmail.com",
        password:`hello123`

    }

    if(user.value === credentials.username && pass.value===credentials.password){
        window.location.href = './hello.html'
    }
    else{
        alert("wrong password")
    }
}