//DOM - Document Object Model
        //DOM là một chuẩn để truy cập và thao tác với các phần tử HTML, CSS

        //element: là một phần tử HTML, ví dụ: <div>, <p>, <h1>, ...
        // cách truy xuất
        // cách lấy các thẻ trong js
        console.log({document});
        // cách lấy thẻ bằng id
        const itemElement = document.getElementById("item_01");
        console.log({itemElement});
        const listElement = document.getElementById("list");
        console.log({listElement});
        // cách lấy thẻ bằng class
        const listItemElements = document.getElementsByClassName("item");
        console.log({listItemElements});
        console.log(listItemElements.length);
        console.log(Array.from(listItemElements));


        Array.from(listItemElements).forEach((element) => {
            console.log(element.innerText);
        });

        // cách lấy thẻ bằng tag name
        const ulElements = document.getElementsByTagName("ul");
        console.log({data: ulElements[0]});
        // cách lấy thẻ bằng querySelector
        const firstItemElement = document.querySelector(".item");
        console.log({firstItemElement});
        // cách lấy tất cả thẻ bằng querySelectorAll
        const allItemElements = document.querySelectorAll(".item");
        console.log({allItemElements});

        const listElementBy = document.getElementById("list");
        // innerText: lấy ra text của phần tử
        console.log(listElementBy.innerText);
        // innerHTML: lấy ra HTML của phần tử
        console.log(listElementBy.innerHTML);
        // textContent: lấy ra text của phần tử, bao gồm cả khoảng trắng
        console.log(listElementBy.textContent);

        // thay đổi nội dung của phần tử
        const itemElementBy = document.querySelectorAll("#item_01")[0];
        itemElementBy.innerText = "Xem phim";

        // classList: lấy ra danh sách class của phần tử
        console.log(itemElementBy.classList);
        // thêm class cho phần tử
        itemElementBy.classList.add("active");
        // xóa class của phần tử
        itemElementBy.classList.remove("item");
        // contains: kiểm tra xem phần tử có chứa class hay không
        console.log(itemElementBy.classList.contains("active"));
        // toggle: nếu phần tử có class thì xóa, nếu không có thì thêm
        itemElementBy.classList.toggle("active");
        // style: thay đổi style của phần tử
        itemElementBy.style.color = "blue";

        console.log({itemElementBy });

        console.log(itemElementBy.parentElement);

        console.log(itemElementBy.parentElement.lastChild);

        console.log("Hello world");

let todos = [
    {id:0 ,name:"Chơi Game", isDOne: true},
    {id:1 ,name:"Nghe nhạc", isDOne: false},
    {id:2 ,name:"Xem phim", isDOne: true},
];

//CRUD 
//Read: đổ hết dữ liệu tên công việc ra giao diện html
const renderData = () =>{

    // Lấy element thẻ cha chứa dữ liệu 
    let listElement = document.getElementsByClassName("listMenu")[0];

    // Clear dữ liệu cũ 
    listElement.innerHTML = ``;
    todos.forEach((todo)=>{
        //createElement : Tạo ra thẻ mới trong HTML
        let itemElement = document.createElement("li");

        //Thêm nội dung
        // itemElement.innerText = todo.name;
        itemElement.innerHTML = `<div style = "padding : 10px">
                                    ${todo.name}
                                    <button>Chỉnh sửa</button>
                                    <button>Delete</button>
                                </div>`        

        // appendChild:Thêm vào DOM
        listElement.appendChild(itemElement);
    });

};
renderData();

// Create:thêm công việc

const handleAddTodo = ()=>{
    let inputElement = document.getElementById("input-todo");
    let newName = inputElement.value;
    console.log(newName);


    let newTodo = {
        id : Date.now(),
        name: newName,
        isDOne:false,
    };
    todos.push(newTodo);
    renderData();
};
handleAddTodo();

let buttonAddElement = document.getElementsByTagName("button")[0];
buttonAddElement.addEventListener("click", handleAddTodo);