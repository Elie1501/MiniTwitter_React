export function Tweet({ id, name, content, like, onLike, onDelete }) {
    return (
        <div className="tweet">
            <h3>{name}</h3>
            <p>{content}</p>
            <button onClick={onLike}>{like} ❤️</button>
            <button onClick={onDelete}>🗑️</button>
        </div>
    );
}
