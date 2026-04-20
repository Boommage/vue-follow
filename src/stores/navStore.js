import { ref } from "vue";
import { useRouter } from "vue-router";

//useNavStore is a composable - a reusable function that utilizes vue's reactivity system - shares logic across components

//stores all navigable routes
const navRoutes = ref([])

export function useNavStore() {
    const router = useRouter()

    const updateNavRoutes = () => {
        const allRoutes = router.getRoutes()
        navRoutes.value = allRoutes.filter((route) => 
        route.meta?.isNavLink )
    }

    //auto-run once
    if(navRoutes.value.length === 0) {
        updateNavRoutes()
    }

    return {
        navRoutes,
        updateNavRoutes
    }
}