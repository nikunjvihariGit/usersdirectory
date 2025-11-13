import { useQuery } from '@tanstack/react-query';
import axios from 'axios'
import React from 'react'
import UserCard from './UserCard';

export default function UsersPage() {

    const fetchUsers = async () => {
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/users');
        return data;
    };

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    });

    if (isLoading)
        return (
            <div className='w-screen h-screen flex justify-center items-center'>
                <p className='text-3xl font-semibold ext-center'>
                    Loading...
                </p>
            </div>
        );

    if (isError) return <p>Error: {error.message}</p>;

    return (
        <div className='flex flex-col justify-center w-full'>
            <h1 className='self-center text-3xl font-semibold p-6 text-white bg-black w-full text-center'>
                Users Directory
            </h1>
            <div className='self-center grid grid-cols-3 gap-20 p-10'>
                {
                    data.map(user => (
                        <UserCard user={user} />
                    ))
                }
            </div>

        </div>
    );
}
