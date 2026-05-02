

export class BaseEndpoint{

    constructor(baseApi, endpointPath){
        this.http = baseApi.http; // Toma el Axios ya configurado
        this.endpointPath = endpointPath; // Guarda la ruta del recurso
    }


    /** GET /categories — lista todos los recursos */
    getAll() {
        return this.http.get(this.endpointPath);
    }
    /** GET /categories/1 — obtiene un recurso por ID */
    getById(id) {
        return this.http.get(`${this.endpointPath}/${id}`);
    }
    /** POST /categories — crea un nuevo recurso */
    create(resource) {
        return this.http.post(this.endpointPath, resource);
    }
    /** PUT /categories/1 — actualiza un recurso existente */
    update(id, resource) {
        return this.http.put(`${this.endpointPath}/${id}`, resource);
    }
    /** DELETE /categories/1 — elimina un recurso */
    delete(id) {
        return this.http.delete(`${this.endpointPath}/${id}`);
    }

}