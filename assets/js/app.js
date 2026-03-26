const cl = console.log;

const productForm = document.getElementById('productForm')
const productContainer = document.getElementById('productContainer')
const titlecontrol = document.getElementById('title')
const descriptioncontrol = document.getElementById('description')
const categorycontrol = document.getElementById('category')
const pricecontrol = document.getElementById('price')
const brandcontrol = document.getElementById('brand')
const stockcontrol = document.getElementById('stock')
const imagecontrol = document.getElementById('image')
const discountcontrol = document.getElementById('discount')
const ratingcontrol = document.getElementById('rating')
const addprobtn = document.getElementById('addprobtn')
const updateprobtn = document.getElementById('updateprobtn')


const BASE_URL = `https://dummyjson.com`
const PRODUCT_URL = `https://dummyjson.com/products`

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })

}

let ProductArr = []

function togglespinner(flag) {
    if (flag) {
        spinner.classList.remove('d-none')
    } else {
        spinner.classList.add('d-none')
    }
}
//generic function 
function makeApicall(api_url, method_name, msg_body = null) {
    msg_body = msg_body ? JSON.stringify(msg_body) : null

    return fetch(api_url, {
        method: method_name,
        body: msg_body,
        headers: {
            "content-type": "application/json",
            "auth": "Token Form LS"
        }
    })
        .then(resobj => {
            return resobj.json().then(res => {
                if (!resobj.ok) {
                    let err = res.error || resobj.statusText || "SOMETHING WENT WRONG"
                    throw new Error(err)
                }
                return res
            })
                .finally(() => {
                    togglespinner()
                })
        })
}

//read

function createproductscards(arr) {
    cl(arr)
    let result = '';
    for (let i = arr.length - 1; i >= 0; i--) {
        result += ` <div class="col-md-4 mb-3" id="${arr[i].id}">
                    <div class="card h-100">

                        <img src="${arr[i].thumbnail}" class="card-img-top" style="height:200px; object-fit:cover;">

                        <div class="card-body">
                        <h5 class="card-title">${arr[i].title}</h5>
                        <p>${arr[i].description}</p>

                        <p><b>Category:</b> ${arr[i].category}</p>
                        <p><b>Price:</b> $${arr[i].price}</p>
                        <p><b>Brand:</b> ${arr[i].brand}</p>
                        <p><b>Stock:</b> ${arr[i].stock}</p>
                        </div>

                        <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                        <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
                        </div>

                    </div>
                    </div>`
    }

    productContainer.innerHTML = result;

}
makeApicall(PRODUCT_URL, "GET")
    .then(res => {
        ProductArr = res.products
        createproductscards(ProductArr)
    })
    .catch(err => {
        cl(err)
    })


//create


function onproductsubmit(eve) {
    eve.preventDefault()

    let pro_obj = {
        title: titlecontrol.value,
        description: descriptioncontrol.value,
        category: categorycontrol.value,
        price: +pricecontrol.value,
        discountPercentage: +discountcontrol.value,
        rating: +ratingcontrol.value,
        stock: +stockcontrol.value,
        brand: brandcontrol.value,
        thumbnail: imagecontrol.value

    }
    makeApicall(`${PRODUCT_URL}/add`, "POST", pro_obj)
        .then(res => {
            productForm.reset()
            let col = document.createElement('div')
            col.className = 'col-md-4 mb-4'
            col.id = res.id
            col.innerHTML = `
                <div class="card h-100">

                                <img src="${res.thumbnail}" class="card-img-top" style="height:200px; object-fit:cover;">

                                <div class="card-body">
                                <h5 class="card-title">${res.title}</h5>
                                <p>${res.description}</p>

                                <p><b>Category:</b> ${res.category}</p>
                                <p><b>Price:</b> $${res.price}</p>
                                <p><b>Brand:</b> ${res.brand}</p>
                                <p><b>Stock:</b> ${res.stock}</p>
                                </div>

                                <div class="card-footer d-flex justify-content-between">
                                <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                                <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
                                </div>

                            </div>`

            productContainer.prepend(col)
            snackbar(`The New product With Id ${res.id} Is Added Successfully !!`, 'success')

        })
        .catch(err => {
            cl(err)
        })
}

//edit

function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${BASE_URL}/products/${EDIT_ID}`

    makeApicall(EDIT_URL, "GET")
        .then(res => {
            titlecontrol.value = res.title
            descriptioncontrol.value = res.description
            categorycontrol.value = res.category
            pricecontrol.value = res.price
            discountcontrol.value = res.discountPercentage
            stockcontrol.value = res.stock
            brandcontrol.value = res.brand
            imagecontrol.value = res.thumbnail
            ratingcontrol.value = res.rating

            updateprobtn.classList.remove('d-none')
            addprobtn.classList.add('d-none')

        })
}


function onproupdate() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATED_URL = `${BASE_URL}/products/${UPDATE_ID}`
    let UPDATED_OBJ = {
        title: titlecontrol.value,
        description: descriptioncontrol.value,
        category: categorycontrol.value,
        price: +pricecontrol.value,
        discountPercentage: +discountcontrol.value,
        rating: +ratingcontrol.value,
        stock: +stockcontrol.value,
        brand: brandcontrol.value,
        thumbnail: imagecontrol.value

    }

    makeApicall(UPDATED_URL, 'PATCH', UPDATED_OBJ)
        .then(res => {
            productForm.reset()
            let col = document.getElementById(UPDATE_ID)
            col.innerHTML = `
                    <div class="card h-100">

                                            <img src="${res.thumbnail}" class="card-img-top" style="height:200px; object-fit:cover;">

                                            <div class="card-body">
                                            <h5 class="card-title">${res.title}</h5>
                                            <p>${res.description}</p>

                                            <p><b>Category:</b> ${res.category}</p>
                                            <p><b>Price:</b> $${res.price}</p>
                                            <p><b>Brand:</b> ${res.brand}</p>
                                            <p><b>Stock:</b> ${res.stock}</p>
                                            </div>

                                            <div class="card-footer d-flex justify-content-between">
                                            <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                                            <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
                                            </div>

                                        </div`
            updateprobtn.classList.add('d-none')
            addprobtn.classList.remove('d-none')
            snackbar(`The New product with id ${res.id} is Updated Successfully !!! `, 'success')
        })
        .catch(err =>{
            cl(err)
        })
} 


function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-4').id
    let REMOVE_URL = `${BASE_URL}/products/${REMOVE_ID}`

      Swal.fire({
        title: "Do you want to remove this?",
        showCancelButton: true,
        confirmButtonText: "REMOVE",
    }).then((result) => {
        if (result.isConfirmed) {

            makeApicall(REMOVE_URL, "DELETE")
                .then(res => {
                    ele.closest('.col-md-4').remove()
                    snackbar(`the product with id ${REMOVE_ID}is removed successfully !!!`, 'success')
                })
                .catch(err => {
                    snackbar(err)
                })
        }

    });
    
}
productForm.addEventListener('submit', onproductsubmit)
updateprobtn.addEventListener('click', onproupdate)