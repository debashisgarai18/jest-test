import { useEffect, useState } from "react" 

export default function UsersComponent() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        (async () => {
            try {
                const resp = await fetch('https://dummyjson.com/users')
                if (!resp.ok) throw new Error('Network response was not ok')
                const data = await resp.json()
                setUsers(data.users)
            } catch (err) {
                console.error('Failed to fetch users', err)
            }
        })()
    }, [])

    return <div>
        {users.map((user) => {
            return <div key={user.id}>
                <h3>{user.firstName} {user.lastName}</h3>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
            </div>
        })}
    </div>
}