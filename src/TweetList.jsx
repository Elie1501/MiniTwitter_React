import { Tweet } from "./Tweet.jsx";

export function TweetList({ tweets, onDelete, onLike }) {
    if (!tweets || tweets.length === 0) {
        return <div>No tweets available.</div>;
    }

    return (
        <div className="tweet-container">
            {tweets.map((tweet) => (
                <Tweet
                    key={tweet.id}
                    id={tweet.id}
                    name={tweet.name}
                    content={tweet.content}
                    like={tweet.like}
                    onDelete={() => onDelete(tweet.id)}
                    onLike={() => onLike(tweet.id)}
                />
            ))}
        </div>
    );
}
