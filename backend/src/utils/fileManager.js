const fs = require('fs').promises;
const fsSync = require('fs');

const cleanupFolder = async (folder)=>{
  try{
    if(fsSync.existsSync(folder)){
      await fs.rm( folder, { recursive:true, force:true });
    }
  }catch(e){
    console.error(`Error al borrar carpeta temporal: ${e.message}`)
  }
};

module.exports = { cleanupFolder };
