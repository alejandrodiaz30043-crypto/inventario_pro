import { supabase } from './main.js'

const inventoryList = document.getElementById('inventory-list')

const productForm = document.getElementById('product-form')

const userEmail = document.getElementById('user-email')

// VERIFICAR SESIÓN
async function verificarSesion() {

    const {
        data: { session }
    } = await supabase.auth.getSession()

    if (!session) {

        window.location.href = 'index.html'

        return
    }

    userEmail.textContent = session.user.email
}

verificarSesion()

// CERRAR SESIÓN
document
.getElementById('btn-logout')
.addEventListener('click', async () => {

    await supabase.auth.signOut()

    window.location.href = 'index.html'
})

// CARGAR PRODUCTOS
async function cargarProductos() {

    const {
        data,
        error
    } = await supabase
    .from('productos')
    .select('*')
    .order('id', { ascending: false })

    if (error) {

        console.log(error)

        return
    }

    inventoryList.innerHTML = ''

    data.forEach(producto => {

        inventoryList.innerHTML += `

            <article class="product-card">

                <h3>
                    ${producto.nombre}
                </h3>

                <p>
                    ${producto.descripcion || ''}
                </p>

                <p>
                    Precio: $${producto.precio}
                </p>

                <p>
                    Cantidad: ${producto.cantidad}
                </p>

                ${
                    producto.imagen_url
                    ?
                    `
                    <img
                        src="${producto.imagen_url}"
                        alt="${producto.nombre}"
                    >
                    `
                    :
                    ''
                }

                <section class="card-actions">

                    <button
                        onclick="editarProducto(${producto.id})"
                    >
                        Editar
                    </button>

                    <button
                        onclick="eliminarProducto(${producto.id})"
                    >
                        Eliminar
                    </button>

                </section>

            </article>
        `
    })
}

cargarProductos()

// GUARDAR / ACTUALIZAR PRODUCTO
productForm.addEventListener('submit', async (e) => {

    e.preventDefault()

    const productId =
    document.getElementById('product-id').value

    const nombre =
    document.getElementById('nombre').value

    const descripcion =
    document.getElementById('descripcion').value

    const precio =
    document.getElementById('precio').value

    const cantidad =
    document.getElementById('cantidad').value

    const imagen_url =
    document.getElementById('imagen_url').value

    let error = null

    // ACTUALIZAR
    if (productId) {

        const response = await supabase
        .from('productos')
        .update({
            nombre,
            descripcion,
            precio,
            cantidad,
            imagen_url
        })
        .eq('id', productId)

        error = response.error

    } else {

        // CREAR
        const response = await supabase
        .from('productos')
        .insert([
            {
                nombre,
                descripcion,
                precio,
                cantidad,
                imagen_url
            }
        ])

        error = response.error
    }

    if (error) {

        console.log(error)

        alert(error.message)

        return
    }

    // LIMPIAR FORMULARIO
    productForm.reset()

    document.getElementById('product-id').value = ''

    cargarProductos()
})

// ELIMINAR PRODUCTO
window.eliminarProducto = async (id) => {

    const confirmar = confirm(
        '¿Eliminar producto?'
    )

    if (!confirmar) return

    const { error } = await supabase
    .from('productos')
    .delete()
    .eq('id', id)

    if (error) {

        console.log(error)

        return
    }

    cargarProductos()
}

// EDITAR PRODUCTO
window.editarProducto = async (id) => {

    const {
        data,
        error
    } = await supabase
    .from('productos')
    .select('*')
    .eq('id', id)
    .single()

    if (error) {

        console.log(error)

        return
    }

    document.getElementById('product-id').value =
    data.id

    document.getElementById('nombre').value =
    data.nombre

    document.getElementById('descripcion').value =
    data.descripcion

    document.getElementById('precio').value =
    data.precio

    document.getElementById('cantidad').value =
    data.cantidad

    document.getElementById('imagen_url').value =
    data.imagen_url
}