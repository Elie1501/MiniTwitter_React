import { useState } from "react";
import { TweetForm } from "./TweetForm.jsx";
import { TweetList } from "./TweetList.jsx";

const DEFAULT_TWEETS = [
  { id: 1, name: "Elie", content: "Je suis choqué", like: 200 },
  { id: 2, name: "Eden", content: "Super", like: 3939 },
  { id: 3, name: "Dan", content: "Cool", like: 1 },
];

function App() {
  const [tweets, setTweets] = useState(DEFAULT_TWEETS);

  const handleAddTweet = (tweet) => {
    const newTweet = {
      id: tweets[tweets.length - 1]?.id + 1 || 1,
      name: tweet.name,
      content: tweet.content,
      like: 0,
    };
    setTweets([newTweet, ...tweets]);
  };

  const onDeleteTweet = (tweetId) => {
    setTweets((curr) => curr.filter((tweet) => tweet.id !== tweetId));
  };

  const onLike = (tweetId) => {
    setTweets((curr) => {
      const copy = [...curr];
      const likedTweet = copy.find((tweet) => tweet.id === tweetId);
      if (likedTweet) likedTweet.like += 1;
      return copy;
    });
  };

  return (
      <div>
        <TweetForm onSubmit={handleAddTweet} />
        <TweetList tweets={tweets} onDelete={onDeleteTweet} onLike={onLike} />
      </div>
  );
}

export default App;
