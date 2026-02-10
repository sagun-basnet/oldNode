export const getUser = (req, res) => {
  res.send("get request done");
};

export const postUser = (req, res) => {
  console.log(req.body);
  res.send(req.body);
};
