import DataURIparser from 'datauri/parser.js';
import path from 'path'

export const getDataUrl=(file)=>{
    const parser=new DataURIparser();
    const  extname=path.extname(file.originalname).toString();
    return parser.format(extname,file.buffer)
}