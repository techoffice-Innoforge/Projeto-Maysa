export default function BookPhoto({ alt, caption, loading, fetchPriority }) {
  return (
    <figure className="book-photo">
      <img
        src="assets/maysa-livro.webp"
        width="1440"
        height="1920"
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
