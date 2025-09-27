import basket_icon from './basket.png'
import logo from './logo.png'
import header_img from './header_img.png'
import search_icon from './search_icon.png'

import aapam from './aapam.jpg'
import badammilk from './badammilk.jpg'
import baji from './baji.jpg'
import coffee from './coffee.jpg'
import curdrice from './curdrice.jpg'
import dosa from './dosa.jpg'
import fish from './fish.jpg'
import idiyapam from './idiyapam.jpg'
import idly from './idly.jpg'
import Jigarthanda from './Jigarthanda.jpg'
import kothuporotta from './kothuporotta.jpg'
import lemonsoda from './lemonsoda.jpg'
import masalvadai from './masalvadai.jpg'
import morning from './morning.png'
import mutton from './mutton.jpg'
import panikaram from './panikaram.jpg'
import pongal from './pongal.jpg'
import poori from './poori.jpg'
import rasam from './rasam.jpg'
import sambar from './sambar.jpg'
import samosa from './samosa.jpg'
import sundal from './sundal.jpg'
import veechu from './veechu.jpg'
import all from './all.jpg'
import sweets from './sweets.jpeg'
import dinner from './dinner.jpg'


import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import app_store from './app_store.png'
import play_store from './play_store.png'
import linkedin_icon from './linkedin_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import cross_icon from './cross_icon.png'
import selector_icon from './selector_icon.png'
import rating_starts from './rating_starts.png'
import profile_icon from './profile_icon.png'
import bag_icon from './bag_icon.png'
import logout_icon from './logout_icon.png'
import parcel_icon from './parcel_icon.png'

export const assets = {
    logo,
    basket_icon,
    header_img,
    search_icon,
    rating_starts,
    add_icon_green,
    add_icon_white,
    remove_icon_red,
    app_store,
    play_store,
    linkedin_icon,
    facebook_icon,
    twitter_icon,
    cross_icon,
    selector_icon,
    profile_icon,
    logout_icon,
    bag_icon,
    parcel_icon
}

// Updated menu list categories for Tamil Cuisine
export const menu_list = [
    {
        menu_name: "All",
        menu_image: all
    },
    {
        menu_name: "Morning Tiffin",
        menu_image: morning
    },
    {
        menu_name: "Rice Varieties",
        menu_image: rasam
    },
    {
        menu_name: "Dinner",
        menu_image: dinner
    },
    {
        menu_name: "Snacks & Sides",
        menu_image: samosa
    },
    {
        menu_name: "Sweets & Desserts",
        menu_image: sweets
    }
]

// Updated food list with Tamil dishes, INR prices, time_slot, and rating
export const food_list = [
    // --- Morning (9 AM - 12 PM) Foods ---
    {
        _id: "1",
        name: "Idli Sambar Combo",
        image: idly,
        price: 45, // INR Price
        description: "Soft Idlis served with hot Sambar and two Chutneys. A classic start.",
        category: "Morning Tiffin",
        time_slot: "Morning", 
        rating: 4.5
    },
    {
        _id: "2",
        name: "Ghee Roast Dosa",
        image: dosa,
        price: 70, // INR Price
        description: "Thin, crispy Dosa roasted in pure ghee, served with variety of chutneys.",
        category: "Morning Tiffin",
        time_slot: "Morning",
        rating: 4.8
    }, 
    {
        _id: "3",
        name: "Pongal Vada Set",
        image: pongal,
        price: 60, // INR Price
        description: "Comforting Ven Pongal served with crispy Medhu Vada and Sambar.",
        category: "Morning Tiffin",
        time_slot: "Morning",
        rating: 4.3
    }, 
    {
        _id: "4",
        name: "Poori Masala",
        image: poori,
        price: 75, // INR Price
        description: "Fluffy pooris served with a flavorful potato masala.",
        category: "Morning Tiffin",
        time_slot: "Morning",
        rating: 4.1
    },
    {
        _id: "5",
        name: "Kuzhi Paniyaram",
        image: panikaram,
        price: 55, // INR Price
        description: "Fermented batter balls cooked in a special pan, served with chutneys.",
        category: "Morning Tiffin",
        time_slot: "Morning",
        rating: 4.0
    },
    
    // --- Afternoon (12 PM - 4 PM) Foods ---
    {
        _id: "6",
        name: "Curd Rice & Pickle",
        image: curdrice,
        price: 80, // INR Price
        description: "Cool and refreshing Thayir Sadam (Curd Rice) with spicy mango pickle.",
        category: "Rice Varieties",
        time_slot: "Afternoon", 
        rating: 4.6
    }, 
    {
        _id: "7",
        name: "Sambar Sadam",
        image: sambar,
        price: 95, // INR Price
        description: "Hearty Sambar Rice mixed with vegetables, perfect for lunch.",
        category: "Rice Varieties",
        time_slot: "Afternoon",
        rating: 4.4
    }, 
    {
        _id: "8",
        name: "Fish Curry Meal (Meen Kulambu)",
        image: fish,
        price: 280, // INR Price
        description: "Tangy Meen Kulambu served with white rice and poriyal.",
        category: "South Indian Curries",
        time_slot: "Afternoon",
        rating: 4.7
    },
    {
        _id: "9",
        name: "Mutton Biryani (Dindigul Style)",
        image: mutton,
        price: 350, // INR Price
        description: "Famous Dindigul style Biryani with tender mutton pieces.",
        category: "Rice Varieties",
        time_slot: "Afternoon",
        rating: 4.9
    },
    {
        _id: "10",
        name: "Rasam Rice & Appalam",
        image: rasam,
        price: 70, // INR Price
        description: "Light and digestive Rasam Rice served with crispy Appalam.",
        category: "Rice Varieties",
        time_slot: "Afternoon",
        rating: 4.3
    },
    
    // --- Evening (4 PM - 6 PM) Foods ---
    {
        _id: "11",
        name: "Masala Vada (Paruppu Vadai)",
        image: masalvadai,
        price: 30, // INR Price
        description: "Crunchy and flavorful lentil fritters, a perfect tea-time snack.",
        category: "Snacks & Sides",
        time_slot: "Evening", 
        rating: 4.5
    },
    {
        _id: "12",
        name: "Bajji Platter",
        image: baji,
        price: 65, // INR Price
        description: "Assorted deep-fried vegetable fritters (Chilli, Onion, Potato).",
        category: "Snacks & Sides",
        time_slot: "Evening",
        rating: 4.2
    },
    {
        _id: "13",
        name: "Samosa (Veg)",
        image: samosa,
        price: 25, // INR Price
        description: "Crispy pastry with spicy potato filling, served with chutney.",
        category: "Snacks & Sides",
        time_slot: "Evening",
        rating: 4.0
    },
    {
        _id: "14",
        name: " Sundal",
        image: sundal,
        price: 40, // INR Price
        description: "Traditional savory snack made with boiled chickpeas and spices.",
        category: "Snacks & Sides",
        time_slot: "Evening",
        rating: 4.3
    },
    
    // --- Night (6 PM - 10 PM) Foods ---
    {
        _id: "15",
        name: "Kothu Parotta (Non-Veg)",
        image: kothuporotta,
        price: 180, // INR Price
        description: "Shredded Parotta stir-fried with chicken, egg, and spicy gravy on a tawa.",
        category: "Snacks & Sides",
        time_slot: "Night", 
        rating: 4.7
    }, 
    {
        _id: "16",
        name: "Appam with Kurma",
        image: aapam,
        price: 120, // INR Price
        description: "Fluffy appams served with a rich, mixed vegetable kurma.",
        category: "Morning Tiffin", // Used as a night item here
        time_slot: "Night",
        rating: 4.5
    }, 
    {
        _id: "17",
        name: "Plain Dosa & Curry",
        image: dosa,
        price: 70, // INR Price
        description: "Crispy plain dosa served with a choice of chicken or vegetable curry.",
        category: "Morning Tiffin", // Used as a night item here
        time_slot: "Night",
        rating: 4.4
    }, 
    {
        _id: "18",
        name: "Idiyappam and Paal (Sweet Milk)",
        image: idiyapam,
        price: 90, // INR Price
        description: "Steamed rice string hoppers served with sweetened coconut milk (Paal).",
        category: "Morning Tiffin", // Used as a night item here
        time_slot: "Night",
        rating: 4.2
    },
    {
        _id: "19",
        name: "Veechu Parotta with Salna",
        image: veechu,
        price: 110, // INR Price
        description: "Thin, layered parottas served with a light, flavorful Salna gravy.",
        category: "Snacks & Sides",
        time_slot: "Night",
        rating: 4.0
    },

    // --- Sweets/Drinks (Distributed) ---
    {
        _id: "20",
        name: "Jigarthanda",
        image: Jigarthanda,
        price: 60, // INR Price
        description: "Famous Madurai cooling drink made of milk, almond gum, and ice cream.",
        category: "Sweets & Desserts",
        time_slot: "Afternoon", 
        rating: 4.8
    },

    {
        _id: "21",
        name: "Badam Milk",
        image: badammilk,
        price: 50, // INR Price
        description: "Warm milk flavored with almonds and saffron.",
        category: "Sweets & Desserts",
        time_slot: "Night",
        rating: 4.6
    },
    {
        _id: "22",
        name: "Filter Coffee",
        image: coffee,
        price: 25, // INR Price
        description: "Strong, authentic South Indian filter coffee.",
        category: "Morning Tiffin",
        time_slot: "Morning",
        rating: 4.9
    },
    {
        _id: "23",
        name: "Lemon Soda",
        image: lemonsoda,
        price: 40, // INR Price
        description: "Refreshing lemon soda with a hint of spice.",
        category: "Sweets & Desserts",
        time_slot: "Afternoon",
        rating: 4.1
    }
]