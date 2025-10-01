import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'appetizer' | 'main' | 'dessert' | 'beverage' | 'special';
  image: string;
  dietary: string[];
  featured: boolean;
  ingredients: string[];
  allergens: string[];
  preparationTime: number;
  spiceLevel?: number;
  calories?: number;
  available: boolean;
}

export interface Chef {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  specialties: string[];
  experience: number;
  awards: string[];
  socialMedia: {
    instagram?: string;
    twitter?: string;
  };
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  price: number;
  image: string;
  available: number;
  maxCapacity: number;
  category: 'wine-tasting' | 'cooking-class' | 'special-dinner' | 'live-music';
  duration: string;
  includes: string[];
}

export interface Reservation {
  id?: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  occasion?: string;
  seatingPreference?: string;
  dietaryRestrictions?: string[];
  status?: 'pending' | 'confirmed' | 'cancelled';
  tableNumber?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  verified: boolean;
  dish?: string;
}

export interface TableAvailability {
  time: string;
  available: boolean;
  tables: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  customizations?: string[];
  specialInstructions?: string;
}

export interface GiftCard {
  id: string;
  amount: number;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  message: string;
  deliveryDate: string;
  code: string;
}

export interface NewsletterSubscriber {
  email: string;
  preferences: string[];
  subscribeDate: string;
}

interface Store {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Authentication
  isAuthenticated: boolean;
  currentUser: any;
  setAuthentication: (isAuth: boolean, user?: any) => void;
  logout: () => void;

  // Menu
  menuItems: MenuItem[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortBy: 'name' | 'price' | 'popularity';
  setSortBy: (sort: 'name' | 'price' | 'popularity') => void;

  // Reservations
  reservation: Partial<Reservation>;
  updateReservation: (data: Partial<Reservation>) => void;
  clearReservation: () => void;
  availableTimes: TableAvailability[];
  setAvailableTimes: (times: TableAvailability[]) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;

  // Cart/Orders
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, customizations?: string[]) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItem: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;

  // Events
  events: Event[];
  selectedEvent: Event | null;
  setSelectedEvent: (event: Event | null) => void;
  bookEvent: (eventId: string, guestInfo: any) => void;

  // Chefs
  chefs: Chef[];

  // Reviews
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;

  // Gift Cards
  giftCards: GiftCard[];
  purchaseGiftCard: (giftCard: Omit<GiftCard, 'id' | 'code'>) => void;

  // Newsletter
  newsletterSubscribers: NewsletterSubscriber[];
  subscribeNewsletter: (email: string, preferences: string[]) => void;

  // UI State
  activeModal: string | null;
  setActiveModal: (modal: string | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  notifications: Array<{id: string; type: 'success' | 'error' | 'info'; message: string}>;
  addNotification: (type: 'success' | 'error' | 'info', message: string) => void;
  removeNotification: (id: string) => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      // Theme
      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

      // Authentication
      isAuthenticated: false,
      currentUser: null,
      setAuthentication: (isAuth, user) => set({ isAuthenticated: isAuth, currentUser: user }),
      logout: () => {
        localStorage.removeItem('lumiere_auth');
        set({ isAuthenticated: false, currentUser: null });
      },

      // Menu
      menuItems: [
        {
          id: '1',
          name: 'Truffle Risotto',
          description: 'Creamy arborio rice with black truffle, aged parmesan, and wild mushrooms, finished with truffle oil',
          price: 48,
          category: 'main',
          image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg',
          dietary: ['vegetarian', 'gluten-free'],
          featured: true,
          ingredients: ['Arborio rice', 'Black truffle', 'Parmesan', 'Wild mushrooms', 'White wine', 'Vegetable stock'],
          allergens: ['dairy'],
          preparationTime: 25,
          calories: 520,
          available: true
        },
        {
          id: '2',
          name: 'Wagyu Beef Tenderloin',
          description: 'Premium A5 wagyu with roasted seasonal vegetables, potato gratin, and red wine jus',
          price: 85,
          category: 'main',
          image: 'https://images.pexels.com/photos/3535383/pexels-photo-3535383.jpeg',
          dietary: [],
          featured: true,
          ingredients: ['A5 Wagyu beef', 'Seasonal vegetables', 'Potato gratin', 'Red wine', 'Herbs'],
          allergens: ['dairy'],
          preparationTime: 35,
          calories: 680,
          available: true
        },
        {
          id: '3',
          name: 'Pan-Seared Scallops',
          description: 'Fresh diver scallops with cauliflower purée, crispy pancetta, and microgreens',
          price: 36,
          category: 'appetizer',
          image: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg',
          dietary: ['gluten-free'],
          featured: false,
          ingredients: ['Diver scallops', 'Cauliflower', 'Pancetta', 'Microgreens', 'Lemon'],
          allergens: ['shellfish'],
          preparationTime: 15,
          calories: 280,
          available: true
        },
        {
          id: '4',
          name: 'Chocolate Soufflé',
          description: 'Warm dark chocolate soufflé with vanilla bean ice cream and gold leaf',
          price: 18,
          category: 'dessert',
          image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
          dietary: ['vegetarian'],
          featured: true,
          ingredients: ['Dark chocolate', 'Eggs', 'Sugar', 'Vanilla ice cream', 'Gold leaf'],
          allergens: ['eggs', 'dairy'],
          preparationTime: 20,
          calories: 420,
          available: true
        },
        {
          id: '5',
          name: 'Tuna Tartare',
          description: 'Fresh yellowfin tuna with avocado, citrus ponzu, sesame oil, and crispy wonton',
          price: 28,
          category: 'appetizer',
          image: 'https://images.pexels.com/photos/1833336/pexels-photo-1833336.jpeg',
          dietary: ['gluten-free'],
          featured: false,
          ingredients: ['Yellowfin tuna', 'Avocado', 'Ponzu', 'Sesame oil', 'Wonton'],
          allergens: ['fish', 'sesame'],
          preparationTime: 12,
          calories: 320,
          available: true
        },
        {
          id: '6',
          name: 'Lobster Thermidor',
          description: 'Classic preparation with cognac cream sauce, gruyère cheese, and herb crust',
          price: 65,
          category: 'main',
          image: 'https://images.pexels.com/photos/2374946/pexels-photo-2374946.jpeg',
          dietary: [],
          featured: true,
          ingredients: ['Fresh lobster', 'Cognac', 'Cream', 'Gruyère cheese', 'Fresh herbs'],
          allergens: ['shellfish', 'dairy', 'alcohol'],
          preparationTime: 30,
          calories: 580,
          available: true
        },
        {
          id: '7',
          name: 'Vintage Wine Selection',
          description: 'Curated selection of premium wines from our sommelier, featuring rare vintages',
          price: 25,
          category: 'beverage',
          image: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg',
          dietary: [],
          featured: false,
          ingredients: ['Premium wine selection'],
          allergens: ['sulfites', 'alcohol'],
          preparationTime: 5,
          available: true
        },
        {
          id: '8',
          name: 'Tiramisu',
          description: 'Traditional Italian dessert with espresso-soaked ladyfingers, mascarpone, and cocoa',
          price: 15,
          category: 'dessert',
          image: 'https://images.pexels.com/photos/6161506/pexels-photo-6161506.jpeg',
          dietary: ['vegetarian'],
          featured: false,
          ingredients: ['Ladyfingers', 'Espresso', 'Mascarpone', 'Cocoa', 'Marsala wine'],
          allergens: ['eggs', 'dairy', 'gluten', 'alcohol'],
          preparationTime: 15,
          calories: 380,
          available: true
        },
        {
          id: '9',
          name: 'Chef\'s Tasting Menu',
          description: '7-course seasonal tasting menu showcasing our chef\'s creativity and finest ingredients',
          price: 125,
          category: 'special',
          image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
          dietary: [],
          featured: true,
          ingredients: ['Seasonal ingredients', 'Chef\'s selection'],
          allergens: ['varies'],
          preparationTime: 120,
          calories: 1200,
          available: true
        }
      ],
      selectedCategory: 'all',
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      searchTerm: '',
      setSearchTerm: (term) => set({ searchTerm: term }),
      sortBy: 'popularity',
      setSortBy: (sort) => set({ sortBy: sort }),

      // Reservations
      reservation: {},
      updateReservation: (data) => set((state) => ({
        reservation: { ...state.reservation, ...data }
      })),
      clearReservation: () => set({ reservation: {} }),
      availableTimes: [
        { time: '17:00', available: true, tables: 3 },
        { time: '17:30', available: true, tables: 2 },
        { time: '18:00', available: false, tables: 0 },
        { time: '18:30', available: true, tables: 1 },
        { time: '19:00', available: true, tables: 4 },
        { time: '19:30', available: true, tables: 2 },
        { time: '20:00', available: false, tables: 0 },
        { time: '20:30', available: true, tables: 3 },
        { time: '21:00', available: true, tables: 5 },
        { time: '21:30', available: true, tables: 2 }
      ],
      setAvailableTimes: (times) => set({ availableTimes: times }),
      selectedDate: '',
      setSelectedDate: (date) => set({ selectedDate: date }),

      // Cart/Orders
      cart: [],
      addToCart: (item, quantity = 1, customizations = []) => set((state) => {
        const existingItem = state.cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
          return {
            cart: state.cart.map(cartItem =>
              cartItem.id === item.id
                ? { ...cartItem, quantity: cartItem.quantity + quantity }
                : cartItem
            )
          };
        }
        return {
          cart: [...state.cart, { ...item, quantity, customizations }]
        };
      }),
      removeFromCart: (itemId) => set((state) => ({
        cart: state.cart.filter(item => item.id !== itemId)
      })),
      updateCartItem: (itemId, quantity) => set((state) => ({
        cart: state.cart.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        )
      })),
      clearCart: () => set({ cart: [] }),
      get cartTotal() {
        return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      // Events
      events: [
        {
          id: '1',
          title: 'Wine Tasting Evening',
          description: 'Join our sommelier for an exclusive wine tasting featuring rare vintages from Bordeaux and Tuscany',
          date: '2024-12-20',
          time: '19:00',
          price: 95,
          image: 'https://images.pexels.com/photos/1850270/pexels-photo-1850270.jpeg',
          available: 12,
          maxCapacity: 20,
          category: 'wine-tasting',
          duration: '2.5 hours',
          includes: ['5 wine tastings', 'Cheese pairings', 'Sommelier guidance', 'Take-home tasting notes']
        },
        {
          id: '2',
          title: 'Chef\'s Table Experience',
          description: 'Intimate dining experience with our head chef preparing a bespoke 8-course menu',
          date: '2024-12-22',
          time: '20:00',
          price: 150,
          image: 'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg',
          available: 6,
          maxCapacity: 8,
          category: 'special-dinner',
          duration: '3 hours',
          includes: ['8-course tasting menu', 'Wine pairings', 'Chef interaction', 'Kitchen tour']
        },
        {
          id: '3',
          title: 'New Year\'s Gala',
          description: 'Celebrate the new year with a spectacular 7-course tasting menu and live jazz',
          date: '2024-12-31',
          time: '19:30',
          price: 200,
          image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
          available: 24,
          maxCapacity: 50,
          category: 'special-dinner',
          duration: '4 hours',
          includes: ['7-course menu', 'Champagne reception', 'Live jazz music', 'Midnight toast']
        },
        {
          id: '4',
          title: 'Cooking Masterclass',
          description: 'Learn to prepare signature dishes with our executive chef in hands-on workshop',
          date: '2024-12-28',
          time: '15:00',
          price: 120,
          image: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg',
          available: 8,
          maxCapacity: 12,
          category: 'cooking-class',
          duration: '3 hours',
          includes: ['Hands-on cooking', 'Recipe cards', 'Lunch included', 'Apron to take home']
        }
      ],
      selectedEvent: null,
      setSelectedEvent: (event) => set({ selectedEvent: event }),
      bookEvent: (eventId, guestInfo) => {
        // Mock booking logic
        set((state) => ({
          events: state.events.map(event =>
            event.id === eventId
              ? { ...event, available: event.available - 1 }
              : event
          )
        }));
      },

      // Chefs
      chefs: [
        {
          id: '1',
          name: 'Alessandro Moretti',
          title: 'Executive Chef',
          bio: 'With over 15 years of experience in Michelin-starred restaurants across Europe, Chef Moretti brings innovative techniques to classic dishes.',
          image: 'https://images.pexels.com/photos/2834914/pexels-photo-2834914.jpeg',
          specialties: ['Italian Cuisine', 'Molecular Gastronomy', 'Truffle Preparation'],
          experience: 15,
          awards: ['Michelin Star 2019-2023', 'James Beard Nominee 2022', 'Best Chef NYC 2021'],
          socialMedia: {
            instagram: '@chef_moretti',
            twitter: '@alessandrochef'
          }
        },
        {
          id: '2',
          name: 'Yuki Tanaka',
          title: 'Pastry Chef',
          bio: 'A master of both traditional French patisserie and modern Japanese dessert techniques, creating unforgettable sweet experiences.',
          image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg',
          specialties: ['French Pastry', 'Japanese Sweets', 'Chocolate Art'],
          experience: 12,
          awards: ['World Pastry Champion 2020', 'Best Dessert NYC 2022'],
          socialMedia: {
            instagram: '@yukipastry'
          }
        },
        {
          id: '3',
          name: 'Marcus Thompson',
          title: 'Sous Chef',
          bio: 'Specialized in seafood preparation and wine pairing, Marcus ensures every dish meets our exacting standards.',
          image: 'https://images.pexels.com/photos/2102934/pexels-photo-2102934.jpeg',
          specialties: ['Seafood', 'Wine Pairing', 'Sauce Preparation'],
          experience: 10,
          awards: ['Rising Chef Award 2021'],
          socialMedia: {
            instagram: '@marcusthompsonchef'
          }
        }
      ],

      // Reviews
      reviews: [
        {
          id: '1',
          name: 'Sarah Johnson',
          rating: 5,
          comment: 'Absolutely incredible dining experience! The truffle risotto was perfection, and the service was impeccable.',
          date: '2024-01-15',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
          verified: true,
          dish: 'Truffle Risotto'
        },
        {
          id: '2',
          name: 'Michael Chen',
          rating: 5,
          comment: 'The chef\'s tasting menu exceeded all expectations. Each course was a work of art. Will definitely return!',
          date: '2024-01-12',
          avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
          verified: true,
          dish: 'Chef\'s Tasting Menu'
        },
        {
          id: '3',
          name: 'Emma Rodriguez',
          rating: 5,
          comment: 'Perfect for our anniversary dinner. The ambiance, food, and service created an unforgettable evening.',
          date: '2024-01-10',
          avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
          verified: true
        }
      ],
      addReview: (review) => set((state) => ({
        reviews: [
          {
            ...review,
            id: Date.now().toString(),
            date: new Date().toISOString().split('T')[0]
          },
          ...state.reviews
        ]
      })),

      // Gift Cards
      giftCards: [],
      purchaseGiftCard: (giftCard) => set((state) => ({
        giftCards: [
          ...state.giftCards,
          {
            ...giftCard,
            id: Date.now().toString(),
            code: `LUM${Math.random().toString(36).substr(2, 8).toUpperCase()}`
          }
        ]
      })),

      // Newsletter
      newsletterSubscribers: [],
      subscribeNewsletter: (email, preferences) => set((state) => ({
        newsletterSubscribers: [
          ...state.newsletterSubscribers,
          {
            email,
            preferences,
            subscribeDate: new Date().toISOString()
          }
        ]
      })),

      // UI State
      activeModal: null,
      setActiveModal: (modal) => set({ activeModal: modal }),
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
      notifications: [],
      addNotification: (type, message) => set((state) => ({
        notifications: [
          ...state.notifications,
          {
            id: Date.now().toString(),
            type,
            message
          }
        ]
      })),
      removeNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      }))
    }),
    {
      name: 'lumiere-store',
      partialize: (state) => ({
        isDarkMode: state.isDarkMode,
        cart: state.cart,
        reservation: state.reservation,
        newsletterSubscribers: state.newsletterSubscribers
      })
    }
  )
);