export type TSong = {
  name: string;
  artist: string;
  imageUrl: string;
  songUrl: string;
  category: string;
};

export const allSongs: TSong[] = [
  // lofi
  ...Array.from({ length: 2 }, (_, i) => ({
    name: `${i + 1}.lofi.mp3`,
    artist: "Ashir Wajahat",
    imageUrl:
      "https://i.scdn.co/image/ab67616d0000aa54518e98ce0ef69f7ce0781157",
    songUrl: `/songs/lofi/${i + 1}.lofi.mp3`,
    category: "lofi",
  })),
  // pop
  ...Array.from({ length: 3 }, (_, i) => ({
    name: `${i + 1}.pop.mp3`,
    artist: "Ashir Wajahat",
    imageUrl:
      "https://i.scdn.co/image/ab67616d0000aa54707ea5b8023ac77d31756ed4",
    songUrl: `/songs/pop/${i + 1}.pop.mp3`,
    category: "pop",
  })),
  // random
  ...Array.from({ length: 9 }, (_, i) => ({
    name: `${i + 1}.random.mp3`,
    artist: "Ashir Wajahat",
    imageUrl:
      "https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/2oSONSC9zQ4UonDKnLqksx/en",
    songUrl: `/songs/random/${i + 1}.random.mp3`,
    category: "random",
  })),
];
