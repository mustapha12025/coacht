import { useMemo } from 'react';
import { useUser } from '@/context/UserContext';
import { ALGERIAN_MEALS, Meal } from '@/data/meals_db';

export function useSmartSwap(activeFilters: string[] = []) {
    const { userProfile } = useUser();

    const suggestions = useMemo(() => {
        let filtered = [...ALGERIAN_MEALS];
        const YESTERDAY_SUGAR_SPIKE = true; // MOCK CONTEXT

        // 1. SAFETY FIRST (Health Conditions)
        if (userProfile.healthCondition === 'diabetes') {
            filtered = filtered.filter(meal => meal.tags.includes('diabetic_safe'));
        } else if (userProfile.healthCondition === 'kidney_failure') {
            filtered = filtered.filter(meal => meal.tags.includes('kidney_safe'));
        }

        // 2. ACTIVE SWAP FILTERS (AND Logic)
        activeFilters.forEach(filterId => {
            switch (filterId) {
                case 'economic':
                    // Economic if priceTier is 1 OR explicitly tagged 'economic'
                    filtered = filtered.filter(meal => meal.priceTier === 1 || meal.tags.includes('economic'));
                    break;
                case 'protein':
                    filtered = filtered.filter(meal => meal.tags.includes('high_protein'));
                    break;
                case 'fast':
                    filtered = filtered.filter(meal => meal.tags.includes('quick_prep'));
                    break;
                default:
                    // Ignore unknown filters
                    break;
            }
        });

        // 3. HABITUAL & CONTEXTUAL SORTING
        return filtered.sort((a, b) => {
            let scoreA = a.frequencyScore || 50;
            let scoreB = b.frequencyScore || 50;

            // Context: Sugar Spike Logic
            // If user had high sugar, CRITICALLY prioritize low_sugar options
            if (YESTERDAY_SUGAR_SPIKE) {
                if (a.tags.includes('low_sugar')) scoreA += 1000;
                if (b.tags.includes('low_sugar')) scoreB += 1000;
            }

            return scoreB - scoreA;
        });
    }, [userProfile.healthCondition, userProfile.budgetPref, activeFilters]);

    return { suggestions };
}
