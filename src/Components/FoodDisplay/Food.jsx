import React, { useContext, useState, useEffect } from 'react';
import './Food.css';
import { StoreContext } from '../../Context/Contet';
import FoodItem from '../FoodItem/FoodItem';

const Food = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  const [currentTimeSlot, setCurrentTimeSlot] = useState(null);

  // Function to determine the current time slot based on the user's requirements
  const getCurrentTimeSlot = () => {
    const now = new Date();
    const hour = now.getHours(); // 0 (midnight) to 23 (11 PM)

    // Morning: 9 AM (9) to 12 PM (12)
    if (hour >= 9 && hour < 12) {
      return "Morning";
    }
    // Afternoon: 12 PM (12) to 4 PM (16)
    else if (hour >= 12 && hour < 16) {
      return "Afternoon";
    }
    // Evening: 4 PM (16) to 6 PM (18)
    else if (hour >= 16 && hour < 18) { 
      return "Evening";
    }
    // Night: 6 PM (18) to 10 PM (22)
    else if (hour >= 18 && hour < 22) {
      return "Night";
    }
    // If outside of defined slots (10 PM to 9 AM)
    return "Unavailable"; 
  };

  // Effect to set and continuously update the current time slot
  useEffect(() => {
    // Initial set
    setCurrentTimeSlot(getCurrentTimeSlot());
    
    // Set an interval to check and update the time slot every minute
    const intervalId = setInterval(() => {
      setCurrentTimeSlot(getCurrentTimeSlot());
    }, 60000); // 60000 ms = 1 minute

    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);

  // Filter food list based on the time slot and category
  const filteredFoodList = food_list.filter(item => {
    const categoryMatch = category === "All" || category === item.category;
    // Only show the item if the store is open AND the item's time slot matches the current slot
    const timeSlotMatch = item.time_slot === currentTimeSlot;
    
    // If the store is unavailable, show nothing
    if (currentTimeSlot === "Unavailable") {
      return false;
    }

    // Otherwise, filter by category AND time slot
    return categoryMatch && timeSlotMatch;
  });

  // Determine the CSS class for dynamic theming
  const themeClass = currentTimeSlot ? `${currentTimeSlot.toLowerCase()}-theme` : '';
  
  const displayTitle = currentTimeSlot !== "Unavailable" 
    ? `Available for ${currentTimeSlot} `
    : `Currently Closed - Operating Hours Apply`;

  return (
    // Apply dynamic theme class here
    <div className={`food-display ${themeClass}`} id='food-display'> 
      <h2>{displayTitle}</h2>
      
      {currentTimeSlot === "Unavailable" ? (
        <p className="unavailable-message">
          Our kitchen is currently closed. Please check back during: 
          Morning (9 AM - 12 PM), Afternoon (12 PM - 4 PM), Evening (4 PM - 6 PM), or Night (6 PM - 10 PM).
        </p>
      ) : (
        <div className="food-display-list">
          {filteredFoodList.length > 0 ? (
            filteredFoodList.map((item, index) => {
              // Note: You must update FoodItem.jsx to accept and display rating/timeSlot
              return (
                <FoodItem 
                  key={item._id} 
                  id={item._id} 
                  name={item.name} 
                  description={item.description} 
                  image={item.image} 
                  price={item.price} 
                  rating={item.rating} // New prop
                  timeSlot={item.time_slot} // New prop
                />
              );
            })
          ) : (
             <p className="no-items-message">
                No items found in the current category for the {currentTimeSlot} slot. Try changing the menu category above!
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Food;