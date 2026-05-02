import { BaseApi } from "../../shared/infrastructure/base-api.js";
import { BaseEndpoint } from "../../shared/infrastructure/base-endpoint.js";

export class PublishingApi extends BaseApi {
    #presidentsEndpoint

    constructor() {
        super();
        this.#presidentsEndpoint = new BaseEndpoint(this, "/presidents");
    }


    getPresidents() { return this.#presidentsEndpoint.getAll(); }
    getPresidentById(id) { return this.#presidentsEndpoint.getById(id); }
    createPresident(resource) { return this.#presidentsEndpoint.create(resource); }
    updatePresident(resource) { return this.#presidentsEndpoint.update(resource.id,
        resource); }
    deletePresident(id) { return this.#presidentsEndpoint.delete(id); }

}