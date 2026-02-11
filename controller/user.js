import db from "../database/db.js";

export const getUser = (req, res) => {
  const q = `select * from user`;
  try {
    db.query(q, (err, result) => {
      if (err) return res.send(err);
      return res.send(result);
    });
  } catch (err) {
    console.log(err);
  }
};

export const postUser = (req, res) => {
  //receving data
  const { name, email, password, phone } = req.body;

  //Query
  const q = `insert into user(name, email, password, phone) values(?,?,?,?)`;

  //Query excute
  db.query(q, [name, email, password, phone], (err, result) => {
    if (err) {
      console.log(err);
      return res.send(err);
    } else {
      res.send(result);
    }
  });
};
