const netw = require('net');

/* data_base_redis_set_as_key_value_lol */
let tasks = [
    { id: 1, task: 'learning js language' },
    { id: 2, task: 'create a web server' },
    { id: 3, task: 'start drawing' },
    { id: 4, task: 'get money' },
    { id: 5, task: 'Not Found' }
];

function pars_req(buffer) {
    const [header_part, body_part] = buffer.split('\r\n\r\n');
    const lines = header_part.split('\r\n');
    const [method, path] = lines[0].split(' ');

    const metadata = {};
    for (let i = 1; i < lines.length; i++) {
        const indx = lines[i].indexOf(':');
        if (indx === -1)
            continue;
        metadata[lines[i].slice(0, indx).trim().toLowerCase()] =
            lines[i].slice(indx + 1).trim();
    }

    return {
        method,
        path,
        metadata,
        body: body_part || ''
    };
}

function send_(socket, status, obj) {
    const document = JSON.stringify(obj);
    const response =
        `HTTP/1.1 ${status}\r\n` +
        `Content-Type: application/json\r\n` +
        `Content-Length: ${Buffer.byteLength(document)}\r\n` +
        `Connection: close\r\n\r\n` +
        document;
    socket.write(response);
    socket.end();
}

function _router(req, socket) {
    const { method, path, body } = req;

    // GET /tasks — list all
    if (method === 'GET' && path === '/tasks') {
        return send_(socket, '200 OK', tasks);
    }

    // GET /tasks/:id — get one by id
    if (method === 'GET' && path.startsWith('/tasks/')) {
        const id = Number(path.split('/')[2]);
        const task = tasks.find(t => t.id === id);
        if (!task) return send_(socket, '404 Not Found', { error: 'Task not found' });
        return send_(socket, '200 OK', task);
    }

    // POST /tasks — create new
    if (method === 'POST' && path === '/tasks') {
        let data_client;
        try {
            data_client = JSON.parse(body);
        } catch {
            return send_(socket, '400 Bad Request', { error: 'Invalid JSON' });
        }
        const new_task = { id: tasks.length + 1, task: data_client.title };
        tasks.push(new_task);
        return send_(socket, '201 Created', new_task);
    }

    // DELETE /tasks/:id
    if (method === 'DELETE' && path.startsWith('/tasks/')) {
        const id = Number(path.split('/')[2]);
        const size_before = tasks.length;
        tasks = tasks.filter(t => t.id !== id);
        if (tasks.length === size_before)
            return send_(socket, '404 Not Found', { error: 'Task not found' });
        return send_(socket, '200 OK', { deleted: id });
    }

    return send_(socket, '404 Not Found', { error: 'Route not found' });
}

const server = netw.createServer((socket) => {
    let buffer = '';

    socket.on('data', (chunk) => {
        buffer += chunk.toString();
        if (buffer.includes('\r\n\r\n')) {
            const req_data = pars_req(buffer);
            _router(req_data, socket);
        }
    });

    socket.on('error', (err) => {
        console.error('Socket error:', err.message);
    });
});

server.on('error', (err) => {
    console.error('Server error:', err.message);
});

server.listen(4242, () => {
    console.log('waiting for connection');
});