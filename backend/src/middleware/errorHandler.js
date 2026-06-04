const errorHandler = (err, req, res, next) => {
  console.error(err);

  // invalid id format 
  if (err.code === '22P02') {
    return res.status(400).json({ success: false, message: 'Invalid ID' });
  }

  res.status(500).json({
    success: false,
    message: err.message || 'Something went wrong',
  });
};

module.exports = errorHandler;
