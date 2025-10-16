    // get all the elements : 
let title= document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let total = document.getElementById('total')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')
let search = document.getElementById('search')
//Application Plan goes like this: 
// 1- lahaja lowla nkhdmo total 
function getTotal(){
    if(price.value != ""){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value 
        total.innerHTML = result
        total.style.background= "green"
        
    }
    else{
        total.innerHTML = "",
        total.style.background= "red"
    }
}






// 2- create product jdid
// 3- nregistriw all data f local storage
// 4- clear inputs after the user done create his product 
// 5- read   => (user can read all his products whener he wants because all products must be saved)
// 6- count  => ( user can decide how many products to add )
// 7- delte  => (user can decide which product to delete) 
// 8- update => (user can update any products added before however he want)
// 9- search => (user can search on any product he want by title or by category its up for the user so he can decide the type of search he want)
// 10- clean => data (user can add only clean data like empty data or something like that)




