Mini Server:
A raw TCP server (net module, no http/Express) that manually parses HTTP requests as text and implements a small REST API over an in-memory tasks array.
netw.createServer() — fires once per new client connection, gives you a socket
socket.on('data', ...) — fires every time bytes arrive from that client; buffered until a full header block (\r\n\r\n) is seen
pars_req() — splits the raw text into method, path, headers, body
_router() — matches method + path against routes, reads/writes tasks
send_() — builds a raw HTTP response string and writes it back on the socket

Routes:

Method	Path	Action
GET	/tasks	list all tasks
GET	/tasks/:id	get one task by id
POST	/tasks	create a task ({"title": "..."} in body)
DELETE	/tasks/:id	delete a task by id

Run it:

bash->|
node server.js

Test it (separate terminal):

bash ->|
curl http://localhost:4242/tasks
curl http://localhost:4242/tasks/2
curl -X POST http://localhost:4242/tasks -d '{"title":"new task"}'
curl -X DELETE http://localhost:4242/tasks/2
