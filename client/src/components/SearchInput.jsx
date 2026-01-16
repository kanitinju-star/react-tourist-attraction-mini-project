function SearchInput({ value, onChange }) {
    const handleChange = (e) => onChange(e.target.value);

    return (
        <div className="search-container">
            <label htmlFor="search">ค้นหาที่เที่ยว</label>
            <input
                id="search"
                type="text"
                placeholder="หาที่เที่ยวแล้วไปกัน ..."
                value={value}
                onChange={handleChange}
            />
        </div>
    );
}

export default SearchInput;
