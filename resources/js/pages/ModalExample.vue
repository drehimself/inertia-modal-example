<script setup lang="ts">
import { Modal } from '@inertiaui/modal-vue';
</script>

<template>
    <Modal v-slot="{ close }">
        <h1 class="text-2xl font-semibold">Example Modal</h1>

        <div class="mt-8">
            <p>
                This modal opens as expected when pressing the "Open Modal"
                button. However, when visiting the URL directly (or refreshing
                the page), the modal does not open. This used to work in
                previous versions before v3.
            </p>

            <p class="mt-2">
                I've included an `appWorkaround.ts` file that AI helped scaffold
                out. It looks like it does work with this workaround in place.
            </p>
        </div>

        <div class="mt-8">
            <button
                type="button"
                @click="close"
                class="rounded border border-gray-400 px-2 py-2 hover:bg-gray-100"
            >
                Close
            </button>
        </div>
    </Modal>
</template>
