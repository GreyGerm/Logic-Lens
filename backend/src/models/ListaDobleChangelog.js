/**
 *
 */

class ChangelogNode{
  constructor(data){
    this.id = data.id;
    this.version = data.version;
    this.titulo = data.titulo;
    this.descripcion = data.descripcion;
    this.autor = data.nombre_usuario
    this.fecha = data.fecha;
    this.next = null;
    this.prev = null;
  }
}

class ChangelogList{
  constructor(){
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  //insertar una version al principio
  createVersion(version){
    const newNode = new ChangelogNode(version);

    if(!this.head){ //Si es el primer nodo del changelog, lo guardamos de primero junto al tail
      this.head = this.tail = newNode;
    }else{ //sino, empujamos el resto para agregar el nuevo
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.size++;
  }

  //elimina y limpia referencias para evitar fugas
  deleteVersion(version){
    let curr = this.findVersion(version);
    if(!curr) return false;

    if(this.size===1) this.head = this.tail = null;
    else if (curr===this.head){
      this.head = curr.next;
      this.head.prev = null;
    }
    else if(curr===this.tail){
      this.tail = curr.prev;
      this.tail.next =null;
    }
    else{
      curr.prev.next = curr.next;
      curr.next.prev = curr.prev;
    }
    curr.next = null;
    curr.prev = null;
    this.size--;
    return true;
  }

  toArray(){
    const logs = [];
    let curr = this.head;
    while(curr){
      logs.push({
        version: curr.version,
        titulo: curr.titulo,
        descripcion: curr.descripcion,
        autor: curr.autor,
        fecha: curr.fecha
      });
      curr  = curr.next;
    }
    return logs;
  }

  findVersion(version){
    let curr = this.head;
    while(curr){
      if(curr.version===version) return curr;
      curr = curr.next;
    }
    return null;
  }

  isValidSequence() {
    let current = this.head;
    while (current && current.next) {
      if (new Date(current.fecha) < new Date(current.next.fecha)) return false;
      current = current.next;
    }
    return true;
  }
}

module.exports = {ChangelogList};
