const mockRestaurantData = {
  restaurantId: 1,
  name: "Yelp Elite Experience Pizza Guys",
  image: "https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?q=80&w=1789&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replace with actual restaurant image URL
  rating: 4.5, // Restaurant overall rating
  introduction: "A popular place for pizza lovers offering a wide variety of options!",
  cuisine: "Italian, Pizza",
  address: "San Jose, California",
  operatingHours: [
    { day: "Monday", open: "11:00 AM", close: "10:00 PM" },
    { day: "Tuesday", open: "11:00 AM", close: "10:00 PM" },
    { day: "Wednesday", open: "11:00 AM", close: "10:00 PM" },
    { day: "Thursday", open: "11:00 AM", close: "10:00 PM" },
    { day: "Friday", open: "11:00 AM", close: "11:00 PM" },
    { day: "Saturday", open: "11:00 AM", close: "11:00 PM" },
    { day: "Sunday", open: "11:00 AM", close: "10:00 PM" },
  ],
  location: {
    lat: 37.358, // Latitude of restaurant
    lng: -121.970, // Longitude of restaurant
  },
  ratingsBreakdown: {
    "5": 50, // Number of 5-star reviews
    "4": 30, // Number of 4-star reviews
    "3": 10, // Number of 3-star reviews
    "2": 5,  // Number of 2-star reviews
    "1": 5,  // Number of 1-star reviews
  },
  reviewsCount: 100, // Total number of reviews
  reviews: [
    {
      id: 1,
      userId: "John Doe",
      rating: 5,
      review: "Amazing pizza! The best I’ve had in the area.",
      profileImage: "https://via.placeholder.com/50", // Replace with user's profile image
    },
    {
      id: 2,
      userId: "Jane Smith",
      rating: 4,
      review: "Great pizza, but a bit too much cheese for my taste.",
      profileImage: "https://via.placeholder.com/50", // Replace with user's profile image
    },
    {
      id: 3,
      userId: "Mike Johnson",
      rating: 3,
      review: "It was okay. Could have been better.",
      profileImage: "https://via.placeholder.com/50", // Replace with user's profile image
    },
  ],
};

export default mockRestaurantData;
