const { createApp, ref, toRefs, watch } = Vue;

createApp({
    setup() {
        // Stats
        const stats = ref({
            totalPatients: 156,
            averageWaitTime: 18,
            activeDoctors: 8,
            servedToday: 45
        });

        return {
            stats
        };
    }
}).mount('#app');
