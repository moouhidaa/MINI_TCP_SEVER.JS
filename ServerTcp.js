const { triggerAsyncId } = require(`async_hooks`);
const  netw =  require(`net`);

/*data_base_redis_set_as_key_value_lol*/
let  tasks = [
    {id: 1 ,task: `learning js language`},
    {id: 2 ,task: `create a web server`},
    {id: 3 ,task: `start  drawing`},
    {id: 4 ,task: `get money`},
    {id: 4 ,task: `Not Found`}
]

function  pars_req(buffer){
   const [header_part, body_part]=  buffer.split(`/r/n/r/n`);
   const  lines  =  header_part.split(`\r\n`);
   const  [method , path] =  lines[0].split(' ');
   const  metadata =  {};
   for(let i = 1;i <  lines.length();i++)
   {
        const  indx =  lines.indexof(':');
        if(indx ==  -1)
            continue;
        metadata[lines[i].slice(0,indx).trim().toLowercase()] = lines[i].slice(indx + 1).trim().toLowercase()
   }
   return {
    method,
    path,
    metadata,
    body : body_part || ' '
   }
}

function  send_(socket,status,obj)
{
    document  =  JSON.stringify(obj);
      const response =
    `HTTP/1.1 ${status}\r\n` +
    `Content-Type: application/json\r\n` +
    `Content-Length: ${Buffer.byteLength(document)}\r\n` +
    `Connection: close\r\n\r\n` +
    body;
    socket.write(response);
    socket.end();
}

function  _router(req ,socket)
{
    const  {method ,path,body} =  req;
    if(method === `GET` &&  path === `/tasks`)
            send(socket,`200k ok`,tasks);
    if(method ===  `GET` &&  path ===  `/tasks/`)
    {
        const  size =  tasks.size();
        if(path.size() == 7 || path[7] == '*')
             return send(socket,`200k ok`,tasks);
        else  if(size - 1 < (tasks[7] - '0'))
            return send(socket,`404 not found`,task[4]);
        const  task =  tasks.find(t => t.id === (tasks[7] - '0'));
        send(socket,`200(success) : ok`,task);
    }
    if(method === `POST` && path === `/tasks`)
    {
        try{
            const data_client =  JSON.parse(body);
        }
        catch{
            return  send_(socket,`404 : error`,`Invalid JSON`);
        }
        const  new_task  =  {id : tasks.length + 1, title : data_client.title};
        tasks.push(new_task);
        return  send_(Socket,`201  Created`,new_task);
    }
    if(methos === `POST` &&  path.startwith(`/tasks/`))
    {
        const  id =  path.split('/')[2];
        const size_before =  tasks.length;
        const  tasks = tasks.filter(t =>  t.id !== id);
        if(size ===  tasks.size)
                return send_(socket,`404 Not Found`,`The task not found`);
        return send_(socket,`200 ok`,{deleted : id});
    }
    return  send_(socket,`404  not found`,{route : `the route not found`});
}

server =  netw.createServer(Socket =>{
    let  buffer  =  '';
    server.on('data',(chrunk) =>{
        buffer +=chrunk.toString();
        if(buffer.includes(`/r/n/r/n`))
        {
            const  rea_data = pars_req(buffer);
            _router(Socket,rea_data);
        }
    })
    server.on(`error`,(err)=>
    {
        console.error(`Server error`, err.message);
    })
})

server.on(`error`,(err)=>
    {
        console.error(`Server error`, err.message);
})

Server.listen((4242),() => {
    console.log(`waiting for connection`) });
