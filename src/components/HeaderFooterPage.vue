<script lang="ts">
</script>

<template>
    <div class="wrapper">
        <header><site-header /></header>
        <main>
            <slot></slot>
        </main>
        <footer><site-footer /></footer>
    </div>
</template>

<style scoped>
.wrapper {
    min-height: 100%;
    display: grid;
    /* https://css-tricks.com/introduction-fr-css-unit/ */
    grid-template-rows: auto 1fr auto;
}

header {
    position: sticky;
    top: 0px;
    left: 0px;
}
</style>