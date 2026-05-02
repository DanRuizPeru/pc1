import {President} from "../domain/model/president.entity.js";

export class PresidentAssembler {
    static toEntityFromResource(resource) {
        return new President({ ...resource });
    }

    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            console.error(`${response.status}, ${response.statusText}`);
            return [];
        }

        let resources = response.data instanceof Array
            ? response.data
            : response.data['presidents'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }

}