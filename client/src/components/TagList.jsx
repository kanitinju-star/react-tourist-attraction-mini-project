function TagList({ tags, onTagClick }) {
    if (!tags || tags.length === 0) return null;

    const displayTags = tags.slice(0, -1); 
    const lastTag = tags[tags.length - 1];  

    const handleTagClick = (e, tag) => {
        e.preventDefault();
        if (onTagClick) {
            onTagClick(tag);
        }
    };

    return (
        <div className="tag-list">
            <span>หมวด </span>
            {displayTags.map((tag, index) => (
                <span key={index}>
                    <a href="#" className="tag-link" onClick={(e) => handleTagClick(e, tag)}>{tag}</a>
                    {index < displayTags.length - 1 && ' '}
                </span>
            ))}
            {lastTag && (
                <>
                    <span> และ </span>
                    <a href="#" className="tag-link" onClick={(e) => handleTagClick(e, lastTag)}>{lastTag}</a>
                </>
            )}
        </div>
    );
}

export default TagList;
