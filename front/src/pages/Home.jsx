import React, { useEffect } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import Dashboard from '../components/DashboardLayout';

const Home = () => {
    const navigate = useNavigate();

    const fetchUser = async () => {
        try {
            const token = localStorage.getItem('token');

            // Si no hay token => login
            if (!token) {
                return navigate('/login');
            }

            const response = await axios.get('http://localhost:3000/auth/home', {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            // Backend devuelve 200 ahora
            if (response.status !== 200) {
                return navigate('/login');
            }

            console.log("Admin:", response.data.admin);

        } catch (err) {
            console.error(err);
            navigate('/login');
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    return <Dashboard />;
};

export default Home;
