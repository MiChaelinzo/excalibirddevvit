// index.js
import { App, Post } from "devvit";

const app = new App({
  name: "Excalibird Game",
  posts: [
    new Post({
      name: "excalibird-game",
      render: () => (
        <Post>
          <WebView src="https://excaliburjs.com/sample-excalibird/" />
        </Post>
      ),
    }),
  ],
});

app.start();
