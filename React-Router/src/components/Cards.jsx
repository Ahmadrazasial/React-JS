import React from 'react'
import { useLoaderData ,useNavigate} from 'react-router'

export async function userLoader({params}) {
    const response = await fetch (`https://jsonplaceholder.typicode.com/users/${params.userid}`);
    if(!response.ok){
        throw new Response(`user not found `,{status:404});
    }
    return response.json();
}

const Cards = () => {
    const user = useLoaderData();
    const navigate = useNavigate();
    const userIds = Array.from({ length: 10 }, (_, i) => i + 1);
  return (
    <div className='container'>
      <div>
        <label htmlFor="user-select" className="mr-2 font-bold">
          Choose User:
        </label>
        <select
          id="user-select"
          value={user.id}
          onChange={(e) => navigate(`/users/${e.target.value}`)}
          className="border p-2 rounded"
        >
          {userIds.map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>
    <div className="card flex border w-full p-5 flex-row text-gray-800 " key={user.id}>
            {/* <img src="./src/image.jpg" alt="image" className="w-[20%] object-cover" /> */}
            <div className="Text flex flex-col gap-2 text-left">
                <div className="id">
                <span><b>Id:</b> {user.id}  </span>
                <span><b>Username:</b> {user.username}</span>
                </div>
                <h2>{`Name: ${user.name}`}</h2>
                <p>{`Email: ${user.email}`}</p>
            </div>
        </div>
        </div>
    
  )
}

export default Cards
