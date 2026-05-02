import {PublishingApi} from "../infrastructure/publishing-api.js";
import {defineStore} from "pinia";
import {computed, ref} from "vue";
import {PresidentAssembler} from "../infrastructure/president-assembler.js";


const publishingApi = new PublishingApi();
const usePublishingStore = defineStore('publishing', ()=>{
    const presidents = ref([]);
    const errors = ref([]);
    const presidentsLoaded = ref(false);


    const presidentCount = computed(() =>
        presidentsLoaded ? presidents.value.length : 0
    );

    function fetchPresident() {
        publishingApi.getPresidents()
            .then(response => {
                console.log("DATA REAL:", response.data); // 👈 debería mostrar 46

                presidents.value = response.data; // 👈 SIN assembler

                console.log("STORE:", presidents.value); // 👈 aquí debe haber datos
                presidentsLoaded.value = true;
            })
            .catch(error => errors.value.push(error));
    }

        function getPresidentById(id) {
            let idNum = parseInt(id);
            return presidents.value.find(c => c["id"] === idNum);
        }
    function addPresident(president) {
        publishingApi.createPresident(president)
            .then(response => {
                const newCategory = PresidentAssembler.toEntityFromResource(response.data);
                presidents.value.push(newCategory);
            })
            .catch(error => errors.value.push(error));
    }

    function updatePresident(president) {
        publishingApi.updateCategory(president)
            .then(response => {
                const updated = PresidentAssembler.toEntityFromResource(response.data);
                const index = presidents.value.findIndex(c => c["id"] === updated.id);
                if (index !== -1) presidents.value[index] = updated;
            })
            .catch(error => errors.value.push(error));
    }

    function deletePresident(president) {
        publishingApi.deletePresident(president.id)
            .then(() => {
                const index = presidents.value.findIndex(c => c["id"] === category.id);
                if (index !== -1) presidents.value.splice(index, 1);
            })
            .catch(error => errors.value.push(error));
    }

    return {
            presidents, errors, presidentsLoaded, presidentCount,
            fetchPresident, getPresidentById, addPresident, updatePresident, deletePresident
    }


    }
);

export default usePublishingStore;

