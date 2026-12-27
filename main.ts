let fs=require('fs')
fs.readdirSync('/input').map(name=>{
let text=fs.readFileSync('/input/'+name,'utf8')
let output=text.replace(/[a-zA-Z]/g,letter=>letter<='Z'?letter.toLowerCase():letter.toUpperCase()).replace(/([^\n])$/,'$1\n')
fs.writeFileSync('/output/'+name.replace('.in','.out'),output)
})
