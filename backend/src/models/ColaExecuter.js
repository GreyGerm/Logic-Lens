/**
 * * Clase para representar los nodos individuales de la cola 
 */

class RequestNode{
    constructor(data){
        this.data = data;
        this.createdAt = Date.now();
        this.next = null;
    }
}

/**
 * *Se implementa una cola (First in - First out) optimizada para manejar peticiones de ejecución de código
 * *esto para agilizar el proceso y evitar sobrecargar el servidor
 * *la complejidad temporal de insersion y extraccion son constantes O(1), asi que ahorramos mucho tiempo al manejar multiples peticiones
 */

class ExecutionQueue{
    //Constructor del objeto cola
    constructor(){
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    /**
     * *Operacion para encolar peticiones (request)
     * @param {Object} ExecutionRequest - La solicitud de ejecución a encolar, contiene req, res y datos adicionales
     */
    enqueue(ExecutionRequest){
        const NewNode = new RequestNode(ExecutionRequest); //crea un nuevo nodo con la peticion

        //Si no hay cola, entonces no existe un nodo cabeza, asi que asignamos el head y el tail como los nuevos nodos
        if(!this.tail){ 
            this.head = this.tail = NewNode;
        } else{ //si hay una cola, solo avanzamos y colocamos el nuevo nodo al final
            this.tail.next = NewNode;
            this.tail = NewNode;
        }
        this.size++; //aumenta el tamaño
    }

    /**Operacion para desencolar peticiones (request)
     * @returns {Object|null} - Retorna la solicitud de ejecución desencolada o null si la cola está vacía
     */
    dequeue(){
        if(!this.head) return null; //si no hay nada, retorna null

        //guarda el nodo que se va a desencolar y avanzamos al siguiente nodo
        const dequeuedNode = this.head;
        this.head = this.head.next;

        if(!this.head){ //si el siguiente head es null, actualizamos tail tambien
            this.tail = null;
        }
        this.size--; //disminuye el tamaño

        dequeuedNode.next = null; //desconecta el nodo desencolado
        return dequeuedNode.data; //retornamos el nodo que desencolamos
    }

    //metodo para verificar si la cola esta vacia, si no hay tamaño retorna true
    isEmpty(){
        return this.size === 0;
    }

    //metodo para obtener el tamaño actual de la cola
    Queuesize(){
        return this.size;
    }

    //metodo para limpiar la cola
    ClearQueue(){
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
}

module.exports = {ExecutionQueue}; //exporta la clase Queue
