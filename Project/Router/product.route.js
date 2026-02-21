const router = require('express').Router();


router.get('/', (req, res) => {

    const product = [
        {
            id: 1,
            name: "Laptop",
            price: 1000,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

        },
        {
            id: 2,
            name: "bottle",
            price: 20,
            category: "Utensils",
            image: "https://images.unsplash.com/photo-1568395216634-ab1b1e848751?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 3,
            name: "Mobile Phone",
            price: 500,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=629&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 4,
            name: "Headphones",
            price: 150,
            category: "Electronics",
            image: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=1626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 5,
            name: "Wrist Watch",
            price: 200,
            category: "Accessories",
            image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=788&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 6,
            name: "Sunglasses",
            price: 80,
            category: "Accessories",
            image: "https://plus.unsplash.com/premium_photo-1673757119677-6445b73a405e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 7,
            name: "gunpla",
            price: 60,
            category: "Toys",
            image: "https://images.unsplash.com/photo-1762376863946-8c7b8dcd84c0?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 8,
            name: "figurine",
            price: 40,
            category: "Toys",
            image: "https://images.unsplash.com/photo-1764730282820-f9cdd430b1c1?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 9,
            name: "board game",
            price: 70,
            category: "Toys",
            image: "https://images.unsplash.com/photo-1640461470346-c8b56497850a?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 10,
            name: "kettle",
            price: 30,
            category: "Utensils",
            image: "https://images.unsplash.com/photo-1571552879083-e93b6ea70d1d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        }

    ]
    res.json(product);
});


module.exports = router;
