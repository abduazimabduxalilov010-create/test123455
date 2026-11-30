
const users = [
    {
        id: 1,
        name: "Ali",
        age: 22,
        email: "ali@gmail.com",
        isActive: true,
        image: "https://i.pravatar.cc/150?img=11"
    },
    {
        id: 2,
        name: "Vali",
        age: 25,
        email: "vali@gmail.com",
        isActive: true,
        image: "https://i.pravatar.cc/150?img=12"
    },
    {
        id: 3,
        name: "Sardor",
        age: 19,
        email: "sardor@gmail.com",
        isActive: false,
        image: "https://i.pravatar.cc/150?img=13"
    },
    {
        id: 4,
        name: "Jasur",
        age: 28,
        email: "jasur@gmail.com",
        isActive: true,
        image: "https://i.pravatar.cc/150?img=14"
    },
    {
        id: 5,
        name: "Diyor",
        age: 24,
        email: "diyor@gmail.com",
        isActive: true,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgegrZ5Qs1IQmTsim7QQmH8EvDvFEpyb_bhx3vXUh5f5DC8_BFGFSbP1gg&s=10"
    },
    {
        id: 6,
        name: "Aziz",
        age: 21,
        email: "aziz@gmail.com",
        isActive: false,
        image: "https://i.pravatar.cc/150?img=16"
    },
    {
        id: 7,
        name: "Bekzod",
        age: 30,
        email: "bekzod@gmail.com",
        isActive: true,
        image: "https://i.pravatar.cc/150?img=17"
    },
    {
        id: 8,
        name: "Farrux",
        age: 26,
        email: "farrux@gmail.com",
        isActive: false,
        image: "https://i.pravatar.cc/150?img=18"
    },
    {
        id: 9,
        name: "Madina",
        age: 23,
        email: "madina@gmail.com",
        isActive: true,
        image: "https://i.pravatar.cc/150?img=19"
    },
    {
        id: 10,
        name: "Malika",
        age: 27,
        email: "malika@gmail.com",
        isActive: true,
        image: "https://i.pravatar.cc/150?img=20"
    }
];

const parent = document.getElementById("parent");

users.forEach(item => {
    const div = document.createElement("tr");

    div.innerHTML = `
        <td>
        ${item.id}
            <div class="flex items-center gap-3">
                <div class="avatar">
                    <div class="mask mask-squircle h-12 w-12">
                        <img src="${item.image}" alt="Avatar" />
                    </div>
                </div>
                <div>
                    <div class="font-bold">${item.name}</div>
                    <div class="text-sm opacity-50">${item.age} years old</div>
                </div>
            </div>
        </td>
        <td>${item.email}</td>
        <td>${item.age}</td>
        <td>
            <span class="badge badge-ghost badge-sm">
                ${item.isActive ? "Active" : "Inactive"}
            </span>
        </td>
    `;

    parent.append(div);
});
