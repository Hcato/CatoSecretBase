import { db } from './FirebaseConfig.js';
import { ref, runTransaction, get } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js";

export const setupCounter = async () => {
    const visitsRef = ref(db, 'stats/counter');
    const counterDisplay = document.getElementById('visit-count');
    const formatNumber = (num) => String(num).padStart(6, '0');

    console.log("Iniciando contador...");

    try {
        const hasVisited = localStorage.getItem('has_visited_cato_base');

        if (!hasVisited) {
            // Caso: Nueva visita
            const result = await runTransaction(visitsRef, (currentValue) => {
                return (currentValue || 0) + 1;
            });

            if (result.committed && counterDisplay) {
                localStorage.setItem('has_visited_cato_base', 'true');
                counterDisplay.innerText = formatNumber(result.snapshot.val());
            }
        } else {
            // Caso: Ya visitó antes
            const snapshot = await get(visitsRef);
            if (counterDisplay && snapshot.exists()) {
                counterDisplay.innerText = formatNumber(snapshot.val());
            }
        }
    } catch (error) {
        console.error("Error crítico en Firebase:", error);
    }
};