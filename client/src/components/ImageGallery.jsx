function ImageGallery({ images }) {
    if (!images || images.length === 0) return null;

    return (
        <div className="image-gallery">
            {images.map((image, index) => (
                <img key={index} src={image} alt={`thumbnail-${index}`} />
            ))}
        </div>
    );
}

export default ImageGallery;
