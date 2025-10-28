import React, { useState, useEffect } from "react";

export default function App(){

  const [users, setUsers] = useState([]);

  const getUsers = async() => {

    try {
      const response = await fetch("http://localhost:3000/users");
      const data = response.json();
      data.then(value => {
        setUsers(value);
      })
    } catch (error) {
      console.error("Erro: ", error);
    };
    }

    useEffect(() => {
      getUsers();  
    }, []);

    return(
      <div>
        <h2>Lista de Usuários</h2>
        {users.length === 0 ?
         (<p>Não há usuários</p>)
         :
        (
          users.map((u) => (
           <div key={u.id}>
            <strong>{u.name}</strong> {u.email}
           </div> 
          ))
        )
        }
      </div>
    )
}