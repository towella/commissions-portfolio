<script lang="ts">
    import { defineComponent } from 'vue';

    export default defineComponent({
        data() {
            return {
                // https://stackoverflow.com/questions/71083110/vue-uncaught-referenceerror-process-is-not-defined
                pathToPublic: import.meta.env.BASE_URL + "art/",

                // layout
                rows: [] as Array<Array<[String, String]>>,

                // styling
                gridColumnWidth: "" as String,
                gridWidthPercentageOfPage: "" as String,
            };
        },

        async beforeMount() {
            this.gridColumnWidth = (100 / this.columns).toString() + "%";
            this.gridWidthPercentageOfPage = this.gridWidthPercentage ? this.gridWidthPercentage.toString() + "%" : "90%";
            await this.getRows();
        },

        methods: {
            async getRows() {
                let row: Array<[String, String]> = [];
                for (let i: number = 0; i < this.images.length; i++) {
                    if (i % this.columns == 0 && i != 0) {
                        this.rows.push(row);
                        row = [];
                    }
                    row.push(this.images[i]!);
                }
                this.rows.push(row);
            }
        },

        props: {
            // specifying props this way forces them to be provided (won't be undefined)
            columns: {type: Number, required: true},
            images: {type: Array<[String, String]>, required: true},
            gridWidthPercentage: Number,
        },
    });
</script>

<template>
    <div class="grid">
        <div class="row" v-for="r in rows">
                <img v-for="c in r" loading="lazy" :src="pathToPublic+c[0]" :alt="''+c[1]">
        </div>
    </div>
</template>

<style scoped>
.grid {
    display: flex;
    flex-direction: column;
    width: v-bind('gridWidthPercentageOfPage');
    margin: 20px auto;
    padding: 20px;
    background-color: var(--dark-background-cream);
    border-radius: 10px;
    gap: var(--grid-column-and-row-spacing);
}

.row {
    display: flex;
    justify-content: center;
    gap: var(--grid-column-and-row-spacing);
}

img {
    display: flex;
    flex: 1;
    padding: 3px;
    margin: 0;
    /* https://stackoverflow.com/questions/47322875/vue-js-dynamic-style-with-variables */
    max-width: v-bind('gridColumnWidth');
    min-width: 0;
    transition: padding 0.5s;
}

img:hover {
    padding: 0;
    transition: padding 0.5s;
}

@media (max-width: 870px) {
    .grid {
        width: 80%;
    }
}
</style>