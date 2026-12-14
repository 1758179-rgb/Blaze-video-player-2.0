// Extend the catalog data without replacing the existing title and episode list.
const blackClover = series.find((item) => item.id === 'black-clover');
if (blackClover) {
  const addedEpisodes = [
    { id: 7, title: 'Episode 7', url: 'https://drive.google.com/file/d/14haBb9b4ccG07w_RYDOa5IOqaJzzKmi_/view?usp=sharing' },
    { id: 8, title: 'Episode 8', url: 'https://drive.google.com/file/d/1MssA8sDHZtDUOeYMi8xhFmUswKyszfLu/view?usp=sharing' },
    { id: 9, title: 'Episode 9', url: 'https://drive.google.com/file/d/1E8GxT20Bv9B7OeOle1pM4W04HJfhFy0J/view?usp=sharing' },
    { id: 10, title: 'Episode 10', url: 'https://drive.google.com/file/d/162ZKMMp39xn-DVKErmUHbJinTDDaDPiu/view?usp=sharing' },
    { id: 11, title: 'Episode 11', url: 'https://drive.google.com/file/d/1eIXZxI2GZtjy3IwdPvlcHDbJKmqwpRjD/view?usp=sharing' }
  ];
  addedEpisodes.forEach((episode) => {
    if (!blackClover.episodes.some((existing) => existing.id === episode.id)) blackClover.episodes.push(episode);
  });
}

series.push(
  {
    id: 'steel-ball-run-stage-1', title: 'Steel Ball Run — Stage 1', subtitle: 'JoJo’s Bizarre Adventure',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqT_FtaiDmU-7ztW9APaOlWhtCRdxXOzW8A9abeDCM-wRI0xEnN1eriY86:https://us.oricon-group.com/upimg/detail/4000/4396/img660/Jojo-part7-SteelBallRun%2520(1).jpg&s=10',
    accent: '#a64648', rating: 8.8, year: 2026, status: 'New', genres: ['Action', 'Adventure'], episodes: [
      { id: 1, title: 'Stage 1', url: 'https://drive.google.com/file/d/1UiY-6RhA74ZtQc6V2gFVvDU4JQCnH_WN/view?usp=sharing' }
    ]
  },
  {
    id: 'steel-ball-run-stages-2-3', title: 'Steel Ball Run — Stages 2–3', subtitle: 'JoJo’s Bizarre Adventure',
    image: 'https://upload.wikimedia.org/wikipedia/en/2/2d/JoJo_Part_7_Steel_Ball_Run.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
    accent: '#a64648', rating: 8.8, year: 2026, status: 'Coming soon', genres: ['Action', 'Adventure'], episodes: []
  }
);

movies.push({
  id: 'the-odyssey', title: 'The Odyssey', subtitle: 'Adventure',
  image: 'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781451674187/the-odyssey-9781451674187_hr.jpg',
  accent: '#d1a550', rating: 0, year: 2026, genres: ['Adventure', 'Drama', 'Fantasy'],
  episodes: [{ id: 1, title: 'Movie', url: 'https://apiplayer.ru/embed/movie/tt33764258?autoplay=1&lang=en&server=s5' }]
});

// app.js already defines and runs the catalog renderer; refresh it with these additions.
if (typeof renderCatalog === 'function') renderCatalog();
