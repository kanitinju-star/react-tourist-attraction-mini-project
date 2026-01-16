import { useState } from 'react';
import TagList from './TagList';
import ImageGallery from './ImageGallery';

const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
};

function TripCard({ trip, onTagClick }) {
    const { title, description, url, photos, tags } = trip;
    const mainImage = photos[0];
    const thumbnails = photos.slice(1, 4);
    const [showToast, setShowToast] = useState(false);

    const handleCopyLink = async (e) => {
        e.preventDefault();
        try {
            await navigator.clipboard.writeText(url);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <article className="trip-card">
            <img src={mainImage} alt={title} className="main-image" />

            <div className="trip-content">
                <h2>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                        {title}
                    </a>
                </h2>

                <p className="description">
                    {truncateText(description)}
                    <a href={url} target="_blank" rel="noopener noreferrer" className="read-more-link">
                        อ่านต่อ
                    </a>
                </p>

                <TagList tags={tags} onTagClick={onTagClick} />
                <ImageGallery images={thumbnails} />
            </div>

            <button className="copy-link-btn" onClick={handleCopyLink} title="Copy link">
                🔗
            </button>

            {showToast && (
                <div className="toast">Copy ลิงค์ลงใน Clipboard</div>
            )}
        </article>
    );
}

export default TripCard;
