const errorHandler = (err, req, res, next) => {
  console.log("Error:", err);
  const statusCode = err.statusCode || 500;

  res.status(statusCode).render("error", {
    message: statusCode === 500 ? "Internal Server Error!" : err.message,
    statusCode,
  });
};

export { errorHandler };
