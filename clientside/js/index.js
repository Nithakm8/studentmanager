

let students=[]
async function getStudents(){
     const res=await fetch('http://localhost:3000/getStudents')
     
     
    const data=await res.json()
    students=data
      let str=''
    students.forEach((stud)=>{
      str+=
        `
        <div class="student">
        
        <tr  class='td bg-gray-200 rounded-md pl-2'> 
        <td><h6><input type="text" id="name-${stud._id}" value="${stud.name}" disabled</h6></td>
        <td><h6><input type="tel" id="rollno-${stud._id}" value="${stud.rollno}"disabled</h6></td>
        <td><h6><input type="text" id="dept-${stud._id}" value="${stud.dept} "disabled</h6></td>
        <td><h6><input type="email" id="email-${stud._id}" value="${stud.email}"disabled</h6></td>
        <td><button class="editbtn bg-green-700 rounded-md text-white w-10" onclick="handleEdit('${stud._id}')">EDIT</button>
        <button class="delbtn bg-red-700 rounded-md text-white w-15" onclick="delete1('${stud._id}')">DELETE</button>
        </tr>
    
    `
    })
    document.getElementById('students').innerHTML=str
}

getStudents()

async function handleEdit(id){
    const rows=document.querySelectorAll('table tr')
    rows.forEach((row)=>{
        const btn=row.querySelector('.editbtn')
        if(btn){
            btn.addEventListener('click',()=>{
                document.querySelectorAll('table input').forEach(inp=>inp.disabled=true)
                document.querySelectorAll('.editbtn').forEach(b=>b.textContent="EDIT")
                const input=row.querySelectorAll('input')
                
                
                if(btn.textContent=='EDIT'){
                    input.forEach(inp=>inp.disabled=false)
                    input[0].focus()
                    btn.textContent='SAVE'
                }
                else{
                    input.forEach(inp=>inp.disabled=true)
                    let rowData=[]
                    input.forEach(inp=>rowData.push(inp.value))
                    btn.textContent="EDIT"
                }
                
            })
        }
    })
    const name=document.getElementById(`name-${id}`).value
     const rollno =document.getElementById(`rollno-${id}`).value
      const dept=document.getElementById(`dept-${id}`).value
       const email=document.getElementById(`email-${id}`).value

       let data={id,name,rollno,dept,email}
      
       

       const jsonData=JSON.stringify(data)
       const res=await fetch('http://localhost:3000/updateData',{
       "method":"PUT",
        "content-type":"text/json",
        "body":jsonData


       })
}

async function delete1(id){
    const res=await fetch('http://localhost:3000/delete1',{
        "method":"DELETE",
        "content-type":"text/plain",
        "body":id
    })
    const message=await res.text()
    console.log(message);
    
    if(message=='success'){
        alert('deleted')
    }
    else{
        alert('deletion failed')
    }

}