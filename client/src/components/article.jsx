import { useTripSearch } from '../hooks/useTripSearch';
import SearchInput from './SearchInput';
import TripCard from './TripCard';

function Article() {
    const { searchText, setSearchText, selectedTags, toggleTag, clearTags, trips, loading, error } = useTripSearch();

    return (
        <div className="article-container">
            <SearchInput value={searchText} onChange={setSearchText} />

            {/* Selected Tags Display */}
            {selectedTags.length > 0 && (
                <div className="selected-tags">
                    <span>กรอง: </span>
                    {selectedTags.map((tag, index) => (
                        <span key={index} className="selected-tag">
                            {tag}
                            <button onClick={() => toggleTag(tag)} className="remove-tag">×</button>
                        </span>
                    ))}
                    <button onClick={clearTags} className="clear-tags">ล้างทั้งหมด</button>
                </div>
            )}

            {loading && <p className="loading">กำลังโหลด...</p>}
            {error && <p className="error">เกิดข้อผิดพลาด: {error}</p>}

            <div className="trip-list">
                {trips.map((trip) => (
                    <TripCard key={trip.eid} trip={trip} onTagClick={toggleTag} />
                ))}
            </div>
        </div>
    );
}

export default Article;