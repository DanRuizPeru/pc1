import axios from "axios";

export class BaseApi{
    #http;
    constructor() {
        this.#http = axios.create({
            baseURL: "https://api.sampleapis.com/presidents",
            headers: {
                'Content-Type': 'application/json',

            },
        });
    }
    get http() {
        return this.#http;
    }

    }