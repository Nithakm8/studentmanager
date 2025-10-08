const fs=require('fs')
const http=require('http')
const url=require('url')
const {MongoClient,ObjectId}=require('mongodb')
const queryString=new require('querystring')
const client=new MongoClient('mongodb://127.0.0.1:27017/')
const app=http.createServer(async(req,res)=>{
    const db=client.db('studentManager')
    const collection=db.collection('students')
    const {pathname}=url.parse(req.url)
    if(pathname=='/'){
        res.writeHead(200,{"content-type":"text/html"})
        res.end(fs.readFileSync('../clientside/index.html'))
    }
    else if(pathname=='/pages/add.html'){
         res.writeHead(200,{"content-type":"text/html"})
        res.end(fs.readFileSync('../clientside/pages/add.html'))
    }
    else if(pathname=='/js/index.js'){
        res.writeHead(200,{"content-type":"text/html"})
        res.end(fs.readFileSync('../clientside/js/index.js'))
    }
    if(pathname=='/submit' && req.method=='POST'){
        let body=''
        req.on('data',(chunks)=>{
            body+=chunks.toString()
        })
        req.on('end',()=>{
            const formData=queryString.parse(body)
            collection.insertOne(formData).then(()=>{
                console.log('Data added successfully');
                
            }).catch((err)=>{
                console.log(err);
                
            })
        })
         res.writeHead(201,{"content-type":"text/html"})
        res.end(fs.readFileSync('../clientside/index.html'))
    }
    if(pathname=='/getStudents' && req.method=='GET'){
        const data= await collection.find().toArray()
        const json=JSON.stringify(data)
         res.writeHead(200,{"content-type":"text/json"})
         res.end(json)
    }
  
    
    if(pathname=='/updateData' && req.method=='PUT'){
       
          let body=''
        req.on('data',(chunks)=>{
                body+=chunks.toString()
        })
        req.on('end',()=>{
            let data=JSON.parse(body)
           
        
            const _id=new ObjectId(data)
            let updateData={
                name:data.name,
                rollno:data.rollno,
                dept:data.dept,
                email:data.email
            }
            console.log("updated",updateData);
            
            collection.updateOne({_id},{$set:updateData})
            .then(()=>{
                 res.writeHead(200,{"content-type":"text/plain"})
                 res.end('success')
            }).catch((err)=>{
                 res.writeHead(200,{"content-type":"text/plain"})
                 res.end('failed')
            })

        })
    }
    if(pathname=='/delete1' && req.method=='DELETE'){
        let body=''
        req.on('data',(chunks)=>{
            body+=chunks.toString()
        })
        req.on('end',()=>{
            let _id=new ObjectId(body)
            collection.deleteOne({_id}).then(()=>{
                res.writeHead(200,{'content-type':'text/plain'})
                res.end('success')
            }).catch((err)=>{
                res.writeHead(200,{'content-type':'text/plain'})
                res.end('Failed')
            })
        })

    }

})
app.listen(3000)