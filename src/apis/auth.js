import { ref } from "vue";

const isAuthenticated = ref(false) //global state that tracks whether user is logged in

const userRole = ref('') //stores 'reg' for regular users or 'vip' 

const login = async (username, password) => {
    //simulate a successful login
    isAuthenticated.value = true
    userRole.value = username === 'vipUser' ? 'vip' : 'reg'
}

const logout = async (username, password) => {
    //simulate a successful logout
    isAuthenticated.value = false
    userRole.value = ''
}

const getUserRole = () => {
    return userRole.value
}

export { isAuthenticated, login, logout, getUserRole }