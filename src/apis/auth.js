import { ref } from "vue";

const isAuthenticated = ref(false) //global state that tracks whether user is logged in

const login = async (username, password) => {
    //simulate a successful login
    isAuthenticated.value = true
}

const logout = async (username, password) => {
    //simulate a successful logout
    isAuthenticated.value = false
}

export { isAuthenticated, login, logout }