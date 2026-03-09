import { prisma } from "../config/db.js";

const addToWatchList = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;

  // verify movie exists
  const movie = await prisma.movie.findUnique({
    where: {
      id: movieId,
    },
  });

  if (!movie) {
    res.status(404).json({ error: "Movie not found!" });
  }

  const existinInWatchList = await prisma.watchlistItem.findUnique({
    where: {
      userId_movieId: {
        userId: req.user.id,
        movieId,
      },
    },
  });

  if (existinInWatchList) {
    res.status(400).json({ error: "Movie already in watchlist!" });
  }

  const watchListItem = await prisma.watchlistItem.create({
    data: {
      userId: req.user.id,
      movieId,
      status: status || "PLANNED",
      rating,
      notes,
    },
  });

  res.status(201).json({
    status: "Success",
    data: {
      watchListItem,
    },
  });
};

const getWatchList = async (req, res) => {
  const { id } = req.params;
  const watchlist = await prisma.watchlistItem.findUnique({
    where: {
      userId: req.user.id,
    },
  });

  res.status(200).json({
    status: "success",
    data: {
      watchlist,
    },
  });
};

const updateWatchList = async (req, res) => {
  const { status, rating, notes } = req.body;
  const { id } = req.params;

  const movieList = await prisma.watchlistItem.findUnique({
    where: { id },
  });

  if (movieList.userId !== req.user.id) {
    return res
      .json(403)
      .json({ error: "You are not the owner of the watch list!" });
  }

  await prisma.watchlistItem.update({
    where: { id },
    data: { status, rating, notes },
  });
};

const deleteWatchList = async (req, res) => {
  const { id } = req.params;
  const watchlistItem = await prisma.watchlistItem.findUnique({
    where: { id },
  });

  if (!watchlistItem) {
    return res.status(404).json({ error: "Watch list item not found!" });
  }

  if (watchlistItem.userId !== req.user.id) {
    return res.status(403).json({
      error: "You are not the owner of the watch list item!",
    });
  }

  await prisma.watchlistItem.delete({
    where: { id },
  });

  res.status(200).json({
    status: "success",
    message: "Movie removed from watchlist",
  });
};

export { addToWatchList, getWatchList, updateWatchList, deleteWatchList };
