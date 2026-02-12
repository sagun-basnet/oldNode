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
export const getSingleUser = (req, res) => {
  const id = req.params.id;
  const q = `select * from user where id = ?`;
  try {
    db.query(q, [id], (err, result) => {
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

export const deleteUser = (req, res) => {
  const id = req.params.id;

  const q = `delete from user where id = ?`;

  db.query(q, [id], (err, result) => {
    if (err)
      return res.status(500).send({
        message: "Error while executing query",
        status: 0,
        err,
      });

    res.status(200).send({
      message: "User deleted successfully",
      status: 1,
      result,
    });
  });
};

export const editUser = (req, res) => {
  const { name, email, password, phone } = req.body;
  const id = req.params.id;

  const value = [name, email, password, phone, id];

  const q = `Update user set name=?, email=?, password=?, phone=? where id = ?`;
  try {
    db.query(q, value, (err, result) => {
      if (err)
        return res.status(500).send({ message: "error aayo", status: 0, err });
      return res.status(200).send({ message: "Success", status: 1, result });
    });
  } catch (err) {
    console.log(err);
  }
};
