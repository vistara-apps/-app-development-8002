import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  cart: [],
  preferences: [],
  subscription: null,
  products: [
    {
      id: 1,
      name: "Handwoven Ceramic Bowl",
      price: 45,
      artisanId: 1,
      artisanName: "Sarah Chen",
      images: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400"],
      description: "Beautiful handwoven ceramic bowl perfect for serving or display.",
      tags: ["ceramics", "handmade", "functional"],
      inventory: 5,
      creationDate: "2024-01-15"
    },
    {
      id: 2,
      name: "Artisan Leather Journal",
      price: 65,
      artisanId: 2,
      artisanName: "Marcus Williams",
      images: ["https://images.unsplash.com/photo-1544816155-12df9643f363?w=400"],
      description: "Hand-stitched leather journal with recycled paper pages.",
      tags: ["leather", "journal", "sustainable"],
      inventory: 3,
      creationDate: "2024-01-10"
    },
    {
      id: 3,
      name: "Wooden Cutting Board",
      price: 85,
      artisanId: 3,
      artisanName: "Emma Thompson",
      images: ["https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400"],
      description: "Handcrafted from sustainable hardwood with natural finish.",
      tags: ["wood", "kitchen", "sustainable"],
      inventory: 8,
      creationDate: "2024-01-20"
    },
    {
      id: 4,
      name: "Hand-Blown Glass Vase",
      price: 120,
      artisanId: 1,
      artisanName: "Sarah Chen",
      images: ["https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400"],
      description: "Unique hand-blown glass vase with organic flowing design.",
      tags: ["glass", "decorative", "unique"],
      inventory: 2,
      creationDate: "2024-01-25"
    }
  ],
  artisans: [
    {
      id: 1,
      userId: 101,
      studioName: "Chen Ceramics",
      name: "Sarah Chen",
      bio: "Creating functional art through traditional pottery techniques.",
      craftTypes: ["ceramics", "pottery"],
      storyContent: "I've been working with clay for over 15 years, learning from masters in Japan and bringing those techniques to my local studio.",
      location: "Portland, OR",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b812?w=200"
    },
    {
      id: 2,
      userId: 102,
      studioName: "Williams Leather Co",
      name: "Marcus Williams",
      bio: "Sustainable leather goods crafted with traditional methods.",
      craftTypes: ["leather", "accessories"],
      storyContent: "Using only ethically sourced materials, I create lasting leather goods that tell a story.",
      location: "Austin, TX",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200"
    },
    {
      id: 3,
      userId: 103,
      studioName: "Thompson Woodworks",
      name: "Emma Thompson",
      bio: "Handcrafted furniture and home goods from reclaimed wood.",
      craftTypes: ["woodworking", "furniture"],
      storyContent: "Every piece tells the story of the tree it came from, giving new life to reclaimed materials.",
      location: "Burlington, VT",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200"
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_PREFERENCES':
      return { ...state, preferences: action.payload }
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.productId === action.payload.productId)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.productId === action.payload.productId
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        }
      }
      return { ...state, cart: [...state.cart, action.payload] }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.productId !== action.payload) }
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'SET_SUBSCRIPTION':
      return { ...state, subscription: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}