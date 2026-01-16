import { useTripSearch } from '../hooks/useTripSearch';
import SearchInput from './SearchInput';
import TripCard from './TripCard';

function Article() {
    const { searchText, setSearchText, trips, loading, error } = useTripSearch();

    // Handle tag click - append tag to current search text
    const handleTagClick = (tag) => {
        // Check if tag is already in search text to avoid duplicates
        const currentTags = searchText.trim().split(' ').filter(t => t !== '');
        if (!currentTags.includes(tag)) {
            const newSearchText = searchText.trim() === '' ? tag : `${searchText.trim()} ${tag}`;
            setSearchText(newSearchText);
        }
    };

    return (
        <div className="article-container">
            <SearchInput value={searchText} onChange={setSearchText} />

            {loading && <p className="loading">กำลังโหลด...</p>}
            {error && <p className="error">เกิดข้อผิดพลาด: {error}</p>}

            <div className="trip-list">
                {trips.map((trip) => (
                    <TripCard key={trip.eid} trip={trip} onTagClick={handleTagClick} />
                ))}
            </div>
        </div>
    );
}

export default Article;