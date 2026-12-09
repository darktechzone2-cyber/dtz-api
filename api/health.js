const { send } = require("./_lib");
module.exports = async (req, res) => {
  send(res, 200, { name: "DTZ API", version: "1.0.0", status: "online", docs: "/", endpoints: 10, time: new Date().toISOString() });
};
