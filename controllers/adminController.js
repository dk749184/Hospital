const db = require("../config/db");

exports.counts = (req, res) => {
  let data = {};

  db.query("SELECT COUNT(*) AS c FROM doctor", (e, r) => {
    data.doctors = r[0].c;

    db.query("SELECT COUNT(*) AS c FROM patient", (e2, r2) => {
      data.patients = r2[0].c;

      db.query("SELECT COUNT(*) AS c FROM schedule", (e3, r3) => {
        data.sessions = r3[0].c;

        db.query("SELECT COUNT(*) AS c FROM appointment", (e4, r4) => {
          data.appointments = r4[0].c;

          res.json(data);
        });
      });
    });
  });
};

exports.doctors = (req, res) => {
  db.query("SELECT * FROM doctor", (err, result) => res.json(result));
};

exports.patients = (req, res) => {
  db.query("SELECT * FROM patient", (err, result) => res.json(result));
};
