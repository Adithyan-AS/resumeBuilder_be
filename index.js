//json-server
const jsonServer = require("json-server");
//returns an express server to perform crud operation
const server = jsonServer.create();
//returns middleware used by json server
const middlewares = jsonServer.defaults();
//middlewares= json parsing,cors
const route = jsonServer.router("db.json");
server.use(middlewares);
server.use(route);
//port
const PORT = 3000 || process.env.PORT;
//server listens port
server.listen(PORT, () => {
  console.log(`server is listening to ${PORT}`);
});
