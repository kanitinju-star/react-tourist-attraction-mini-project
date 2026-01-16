import { useState, useEffect } from 'react';
import axios from 'axios';

export const useTripSearch = () => {
    const [searchText, setSearchText] = useState('');
    const [selectedTags, setSelectedTags] = useState([]);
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

    // Client-side filter by selected tags
    const filteredTrips = selectedTags.length > 0
        ? trips.filter(trip =>
            selectedTags.every(tag => trip.tags.includes(tag))
        )
        : trips;

    // Toggle tag selection
    const toggleTag = (tag) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    };

    // Clear all selected tags
    const clearTags = () => {
        setSelectedTags([]);
    };

    return {
        searchText,
        setSearchText,
        selectedTags,
        toggleTag,
        clearTags,
        trips: filteredTrips,
        loading,
        error
    };
};
