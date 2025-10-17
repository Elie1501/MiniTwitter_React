export function TweetForm({ onSubmit }) {
    const handleSubmit = (event) => {
        event.preventDefault();
        const name = event.target.name.value;
        const content = event.target.content.value;

        const newTweet = { name, content, like: 0 };
        onSubmit(newTweet);

        event.target.reset();
    };

    return (
        <form onSubmit={handleSubmit} className="tweet-form">
            <h4>New Tweet</h4>
            <input type="text" name="name" placeholder="Your name" required />
            <textarea name="content" placeholder="What's happening?" required></textarea>
            <button type="submit">Tweet</button>
        </form>
    );
}
