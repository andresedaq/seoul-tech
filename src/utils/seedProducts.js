import db from "../db/db.js";
import { collection, addDoc } from "firebase/firestore";

const products = [
    {
        id: 1,
        name: "S25 ULTRA",
        description: "Gama alta de Samsung, 256GB, 12GB RAM, 6.9 pulgadas, AMOLED, 120Hz",
        stock: 100,
        image: "/public/img/S25ULTRA.webp",
        price: 3599999,
        category: "smartphones"
    },
    {
        id: 2,
        name: "Flip 7",
        description: "Gama alta perteneciente a la linea Galaxy Z de Samsung, 256GB, 12GB RAM, 6.7 pulgadas, AMOLED, 120Hz",
        stock: 55,
        image: "/public/img/FLIP7.webp",
        price: 2399999,
        category: "smartphones"
    },
    {
        id: 3,
        name: "Buds 3 Pro",
        description: "Auriculares Inalambricos de SeoulTech, versión Pro con cancelación activa de ruido",
        stock: 60,
        image: "/public/img/BUDS3PRO.jpg",
        price: 600000,
        category: "accesorios"
    },
    {
        id: 4,
        name: "SmartTag",
        description: "Localizador inteligente de SeoulTech",
        stock: 250,
        image: "/public/img/SMARTTAG.jpg",
        price: 60000,
        category: "accesorios"
    },
    {
        id: 5,
        name: "S11",
        description: "Tablet SeoulTech S11, 11 pulgadas, 256GB, 12GB RAM",
        stock: 25,
        image: "/public/img/S11.jpg",
        price: 2199999,
        category: "tablets"
    },
    {
        id: 6,
        name: "S10",
        description: "Tablet SeoulTech S10, 10 pulgadas, 128GB, 8GB RAM",
        stock: 11,
        image: "/public/img/S10.jpg",
        price: 1999999,
        category: "tablets"
    }
];

const seedProducts = async () => {
    try {
        const productsRef = collection(db, "products");

        products.map(async ({ id, ...dataProduct }) => {
            await addDoc(productsRef, dataProduct);
            console.log("Productos subidos correctamente");
        });

    } catch (error) {
        console.log(error);
    }
};

seedProducts();
