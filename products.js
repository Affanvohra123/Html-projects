// --- Product Data Engine V5.0 ---
const CURRENT_VERSION = '5.0';

function initializeProducts() {
    console.log("Checking Asset Version: ", localStorage.getItem('products_ver'));

    // Total purge if version mismatch or data missing
    if (!localStorage.getItem('products') || localStorage.getItem('products_ver') !== CURRENT_VERSION) {
        console.log("Purging legacy assets and loading V5.0 Master Collection...");

        const products = [
            // Watches
            { id: 5, name: "Premium Onyx Watch", category: "watch", price: 450, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000" },
            { id: 6, name: "Minimalist Silver Chrono", category: "watch", price: 180, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000" },
            { id: 15, name: "Midnight Leather Edition", category: "watch", price: 290, image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1000" },

            // Jewelry / Rings
            { id: 9, name: "Diamond Solitaire Halo", category: "rings", price: 1200, image: "https://images.unsplash.com/photo-1605100259772-74401f89dd30?auto=format&fit=crop&q=80&w=1000" },
            { id: 10, name: "Gold Eternity Band", category: "rings", price: 350, image: "https://images.unsplash.com/photo-1605102062083-ae61a51393f3?auto=format&fit=crop&q=80&w=1000" },
            { id: 19, name: "Royal Sapphire Royale", category: "rings", price: 850, image: "https://images.unsplash.com/photo-1627250327044-0994cc9a2af9?auto=format&fit=crop&q=80&w=1000" },
            { id: 20, name: "Lustrous Pearl Signet", category: "rings", price: 240, image: "https://images.unsplash.com/photo-1598560917505-59a3ad559049?auto=format&fit=crop&q=80&w=1000" },

            // Ladies Clothing
            { id: 7, name: "Cerulean Silk Gown", category: "ladies cloth", price: 220, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=1000" },
            { id: 8, name: "Classic Noir Blazer", category: "ladies cloth", price: 150, image: "https://images.unsplash.com/photo-1548624149-fb9bb7030d32?auto=format&fit=crop&q=80&w=1000" },
            { id: 17, name: "Floral Meadow Dress", category: "ladies cloth", price: 110, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=1000" },
            { id: 18, name: "Ivory Satin Wrap", category: "ladies cloth", price: 135, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1000" },

            // T-Shirts
            { id: 3, name: "Boutique Cotton Tee", category: "t-shirt", price: 45, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=1000" },
            { id: 4, name: "Modernist Graphic Tee", category: "t-shirt", price: 55, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=1000" },
            { id: 13, name: "Slate V-Neck Essential", category: "t-shirt", price: 40, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=1000" },

            // Boys & Bags
            { id: 21, name: "Rugged Denim Jacket", category: "boys", price: 65, image: "https://images.unsplash.com/photo-1519457431-757398328114?auto=format&fit=crop&q=80&w=1000" },
            { id: 23, name: "Cognac Leather Voyager", category: "bags", price: 210, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000" },
            { id: 24, name: "Urban Stealth Backpack", category: "bags", price: 95, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000" },

            // Accessories
            { id: 22, name: "Crystal Audio Pods", category: "accessories", price: 190, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1000" }
        ];

        localStorage.setItem('products', JSON.stringify(products));
        localStorage.setItem('products_ver', CURRENT_VERSION);
        console.log("Assets Re-synced successfully to V5.0");
        return true;
    }
    return false;
}

// Initial Run
if (initializeProducts()) {
    setTimeout(() => { location.reload(); }, 100);
}

function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}
