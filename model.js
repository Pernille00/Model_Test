// del 1 
const model = {
    app: {
        currentPage: "mainpage",
    },


    // del 2
    viewState: {
        cart: [],


        cakeOrder: {
            cake: {
                typeCake: null,
                filling: null,
                decorations: null,
                customerComment: "",
                size: null,
            },
        },

        userInformation: {
            username: '',
            password: '',
        },

        orderInformation: {
            guestOrder: {
                guestName: '',
                guestSurname: '',
            },
            paymentInformation: {
                cardNumber: 0,
                cvcNumber: 0,
            },
            setPickupTime: {
                date: 'YYYY-MM-DD',
                time: 'HH:mm',
            },
        },


        merchandiseAdmin: {
            edit: {
                contents: [],
                price: 0,
                allergens: [],
                id: [0],
                picture: "",
                inventory: true,
            },
        },
    },


    // del 3 - data
    freshProduce: [
        {
            title: null,
            category: [1],
            contents: ["ost", "skinke"],
            price: 119,
            allergenID: [1],
            id: 0,
            image: "eksempel.png",
            stock: false,
        },
    ],

    spread: [
        {
            id: 1,
            name: "ost",
        },
        {
            id: 2,
            name: "skinke",
        },
        {
            id: 3,
            name: "paprika",
        }
    ],
    allergens: ['gluten', 'egg', 'melk', 'hvete', /*+++**/],
    allergens: [
        {
            id: 1,
            name: "gluten"
        }
    ],
    categories: [
        {
            id: 1,
            name: "baguette"
        },
        {
            id: 2,
            name: "bakst"
        },
        {
            id: 3,
            name: "søtsaker"
        },
        {
            id: 4,
            name: "kald drikke"
        },
        {
            id: 5,
            name: "varm drikke"
        },
        {
            id: 6,
            name: "allergivennligge alternativer"
        }
    ],


    cakes: {
        typeCake: ['vanilje', 'sjokolade', 'bløtekake', 'jordbær', 'banan', 'gulrot', 'red velvet'],
        filling: ['frukt&bær', 'vaniljekrem', 'krem'/*+++*/],
        decorations: ['kundeKommentar', 'bursdag', 'bryllup', 'konfirmasjon', 'valentines', 'årslag'],
        roundCake: ['18cm', '20cm', '22cm', '24cm', '26cm', '28cm'],
        squareCake: ['18*18', '20*20', '22*22', '24*24', '26*26', '28*28'],
    },

    user: [
        {
            id: 0,
            name: "",
            email: "",
            password: "",
            customernumber: "",
            orders: [51561564]
        },
    ],

    order: [
        {
            products: [],
            pickuptime: "",
            id: 1561564,
            }
            ] 
}