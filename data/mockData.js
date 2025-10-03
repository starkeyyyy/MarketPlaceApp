// Mock data for the application

export const mockProducts = [
  {
    id: '1',
    title: 'Organic Tomatoes',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop',
    description: 'Fresh organic tomatoes grown locally',
    sellerId: 'seller1',
    sellerName: 'Green Farm Co.',
    status: 'available'
  },
  {
    id: '2',
    title: 'Fresh Carrots',
    price: 3.49,
    image: 'https://images.unsplash.com/photo-1582515073490-39981397c445?w=300&h=300&fit=crop',
    description: 'Crisp and sweet organic carrots',
    sellerId: 'seller1',
    sellerName: 'Green Farm Co.',
    status: 'available'
  },
  {
    id: '3',
    title: 'Artisan Bread',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=300&h=300&fit=crop',
    description: 'Handmade sourdough bread',
    sellerId: 'seller2',
    sellerName: 'Local Bakery',
    status: 'available'
  },
  {
    id: '4',
    title: 'Free-Range Eggs',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop',
    description: 'Farm fresh free-range eggs',
    sellerId: 'seller1',
    sellerName: 'Green Farm Co.',
    status: 'available'
  },
  {
    id: '5',
    title: 'Honey Jar',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?w=300&h=300&fit=crop',
    description: 'Pure wildflower honey',
    sellerId: 'seller3',
    sellerName: 'Bee Happy Farm',
    status: 'available'
  }
];

export const mockOrders = [
  {
    id: 'order1',
    productId: '1',
    customerId: 'customer1',
    customerName: 'John Doe',
    quantity: 2,
    totalPrice: 9.98,
    status: 'pending',
    orderDate: '2025-10-01'
  },
  {
    id: 'order2',
    productId: '3',
    customerId: 'customer2',
    customerName: 'Jane Smith',
    quantity: 1,
    totalPrice: 6.99,
    status: 'completed',
    orderDate: '2025-09-30'
  }
];

export const mockChats = [
  {
    id: 'chat1',
    participants: ['seller1', 'customer1'],
    messages: [
      {
        id: 'msg1',
        senderId: 'customer1',
        text: 'Hi, are the tomatoes still available?',
        timestamp: '2025-10-03T10:30:00Z'
      },
      {
        id: 'msg2',
        senderId: 'seller1',
        text: 'Yes, they are fresh and ready for pickup!',
        timestamp: '2025-10-03T10:35:00Z'
      }
    ],
    lastMessage: 'Yes, they are fresh and ready for pickup!',
    lastMessageTime: '2025-10-03T10:35:00Z'
  },
  {
    id: 'chat2',
    participants: ['seller1', 'customer2'],
    messages: [
      {
        id: 'msg3',
        senderId: 'customer2',
        text: 'When will the carrots be ready?',
        timestamp: '2025-10-02T14:20:00Z'
      },
      {
        id: 'msg4',
        senderId: 'seller1',
        text: 'They will be ready tomorrow morning.',
        timestamp: '2025-10-02T14:25:00Z'
      }
    ],
    lastMessage: 'They will be ready tomorrow morning.',
    lastMessageTime: '2025-10-02T14:25:00Z'
  }
];