import { useState, useEffect } from 'react';
import axios from 'axios';

export const useTripSearch = () => {
    const [searchText, setSearchText] = useState('');
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTrips = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get(`http://localhost:4001/trips?keywords=${searchText}`);
                setTrips(response.data.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTrips();
    }, [searchText]);

    return { searchText, setSearchText, trips, loading, error };
};
