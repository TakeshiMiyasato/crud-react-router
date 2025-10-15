import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {

    const [lista, setLista] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        fetchUserList()
    }, [])

    const fetchUserList = () => {
        axios.get('https://api.escuelajs.co/api/v1/users/')
            .then((res) => {
                console.log('getAllUsers res', res.data)
                setLista(res.data)
            }).catch((err) => {
                console.log('error al llamar getAllUsers: ', err)
            })
    }

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            padding: '20px',
            width: '100%',
        }}>
            {lista.map((user) => (
                <div key={user.id} onClick={() => {navigate(`userForm/${user.id}`)}} style={{
                    border: '1px solid #2c2c2cff',
                    borderRadius: '8px',
                    padding: '16px',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    backgroundColor: '#2c2c2cff',
                    cursor: 'pointer',
                }}>
                    <h3 style={{ marginBottom: '8px' }}>
                        {user.name || 'Sin nombre'}
                    </h3>
                    <p style={{ margin: '4px 0' }}>
                        <strong>Email:</strong> {user.email}
                    </p>
                    <p style={{ margin: '4px 0' }}>
                        <strong>Role:</strong> {user.role}
                    </p>
                </div>
            ))}
        </div>
    )
}
