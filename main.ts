import f from'fs'
let{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,n=f.readdirSync(I)[0],r=(f.readFileSync(I+'/'+n)+'').split('\n'),K=x=>x.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0))
r.pop()
r.sort((a,b,k=K(a),l=K(b))=>k<l?-1:k>l)
f.writeFileSync(O+'/'+n.slice(0,-2)+'out',r.join('\n')+'\n')