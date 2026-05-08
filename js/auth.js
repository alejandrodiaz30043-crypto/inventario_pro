import { supabase } from './main.js'

// LOGIN
const loginForm = document.getElementById('login-form')

if (loginForm) {

    loginForm.addEventListener('submit', async (e) => {

        e.preventDefault()

        const email = document.getElementById('login-email').value

        const password = document.getElementById('login-password').value

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) {
            alert(error.message)
            return
        }

        window.location.href = 'inventario.html'
    })
}

// REGISTRO
const registerForm = document.getElementById('register-form')

if (registerForm) {

    registerForm.addEventListener('submit', async (e) => {

        e.preventDefault()

        const email = document.getElementById('register-email').value

        const password = document.getElementById('register-password').value

        const { error } = await supabase.auth.signUp({
            email,
            password
        })

        if (error) {
            alert(error.message)
            return
        }

        alert('Usuario registrado correctamente')

        window.location.href = 'index.html'
    })
}