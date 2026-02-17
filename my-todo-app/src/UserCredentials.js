export const userCredentials = [
    {  
        id: 1,
        username: "john_doe",
        password: "johnd"
    },
    {
        id:2,
        username: "jane_smith",
        password: "janes"
    }];


    localStorage.setItem("userCredentials", JSON.stringify(userCredentials));

    