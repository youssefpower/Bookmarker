var productBookmarkName = document.getElementById("bookmarkName") ; 
var productBookmarkURL = document.getElementById("bookmarkURL") ;
var arr =[] ;
if(localStorage.getItem("products") == null){
    arr=[] ;

}else{
    arr = localStorage.getItem('products');
    arr = JSON.parse(arr) ; 
    displayProduct();
}
function submit()
{
    var product ={
        code :productBookmarkName.value,
        url :productBookmarkURL.value,
    }
    
    arr.push(product); 
    clear() ;
    displayProduct();
    localStorage.setItem('products' , JSON.stringify(arr));
    console.log(arr);
}
function clear(){

    productBookmarkName.value ="";
    productBookmarkURL.value ="";
    } 
    function displayProduct()
{
    var cont=`` ;
    for(i=0 ; i<arr.length ; i++){
      cont +=`   <tr>
                <td>${[i+1]}</td>
                <td>${arr[i].code}</td>
                <td>
                 <a href="${arr[i].url}" target="_blank" class="btn btn-success px-3">
                 <i class="fa-solid fa-eye pe-2"></i>
                 Visit</a>

                </td>
                <td><button onclick="deleteProduct(${i});" type="button" class="btn btn-danger "><i class="fa-solid fa-trash-can"></i>
                  Delete

                </button></td>
              </tr>`
    }
    document.getElementById("tablecaption").innerHTML= cont;
}
function deleteProduct(deleteIndex){
    arr.splice(deleteIndex ,1);
    displayProduct();
     localStorage.setItem('products' , JSON.stringify(arr));
}