import React, { useEffect, useState } from 'react';
import config from '../constants.js';
import { ArrowLeftOnRectangleIcon, PlusIcon, BuildingStorefrontIcon, TagIcon, MapPinIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newRestaurant, setNewRestaurant] = useState({ name: '', description: '', address: '', cuisine: 'American' });
  const [isCreating, setIsCreating] = useState(false);

  // Fetch restaurants owned by the current user
  const loadRestaurants = async () => {
    setIsLoading(true);
    try {
      const response = await manifest.from('Restaurant').find({
        filter: { owner: user.id },
        include: ['owner']
      });
      setRestaurants(response.data);
    } catch (error) {
      console.error("Failed to load restaurants:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadRestaurants();
    }
  }, [user]);

  const handleCreateRestaurant = async (evt) => {
    evt.preventDefault();
    setIsCreating(true);
    try {
      const createdRestaurant = await manifest.from('Restaurant').create({
        ...newRestaurant,
        owner: user.id,
      });
      // Add new restaurant to the top of the list
      setRestaurants(prev => [createdRestaurant, ...prev]);
      // Reset form
      setNewRestaurant({ name: '', description: '', address: '', cuisine: 'American' });
    } catch (error) {
      console.error("Failed to create restaurant:", error);
      alert('Error: Could not create the restaurant.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-2">
             <BuildingStorefrontIcon className="h-8 w-8 text-blue-600" />
             <h1 className="text-2xl font-bold text-gray-900">FlavorFleet Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
             <span className="text-sm text-gray-600">Welcome, <span className="font-medium text-gray-800">{user?.name}</span></span>
             <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-500 hover:text-gray-700">Admin</a>
            <button
              onClick={onLogout}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {/* Create New Restaurant Form */}
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <PlusIcon className="h-6 w-6 mr-2 text-blue-500" />
                Add a New Restaurant
              </h2>
              <form onSubmit={handleCreateRestaurant} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text" id="name" placeholder="My Awesome Pizzeria"
                    value={newRestaurant.name}
                    onChange={(e) => setNewRestaurant({ ...newRestaurant, name: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    required
                  />
                </div>
                 <div className="col-span-1">
                  <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700">Cuisine</label>
                  <select
                    id="cuisine"
                    value={newRestaurant.cuisine}
                    onChange={(e) => setNewRestaurant({ ...newRestaurant, cuisine: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  >
                    {['Italian', 'Mexican', 'Japanese', 'Indian', 'American', 'Chinese'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                  <input
                    type="text" id="address" placeholder="123 Main St, Anytown, USA"
                    value={newRestaurant.address}
                    onChange={(e) => setNewRestaurant({ ...newRestaurant, address: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>
                 <div className="col-span-2">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                   <textarea
                    id="description"
                    placeholder="Serving the best slices in town..."
                    rows={3}
                    value={newRestaurant.description}
                    onChange={(e) => setNewRestaurant({ ...newRestaurant, description: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>
                <div className="col-span-2 text-right">
                  <button type="submit" disabled={isCreating} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400">
                    {isCreating ? 'Saving...' : 'Create Restaurant'}
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          {/* Restaurants List */}
           <div className="px-4 py-6 sm:px-0">
             <h2 className="text-2xl font-semibold text-gray-800 mb-4 px-4 sm:px-0">Your Restaurants</h2>
             {isLoading ? (
               <p className="text-gray-500">Loading your restaurants...</p>
             ) : restaurants.length === 0 ? (
               <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md">
                 <BuildingStorefrontIcon className="mx-auto h-12 w-12 text-gray-400" />
                 <h3 className="mt-2 text-sm font-medium text-gray-900">No restaurants found</h3>
                 <p className="mt-1 text-sm text-gray-500">Get started by adding your first restaurant above.</p>
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {restaurants.map(restaurant => (
                   <div key={restaurant.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
                     <img className="h-48 w-full object-cover" src={restaurant.coverImage?.thumbnail?.url || 'https://via.placeholder.com/400x250/E2E8F0/4A5568?text=No+Image'} alt={restaurant.name} />
                     <div className="p-4">
                       <h3 className="text-lg font-semibold text-gray-900">{restaurant.name}</h3>
                       <p className="text-sm text-gray-600 mt-1 line-clamp-2">{restaurant.description}</p>
                       <div className="mt-4 space-y-2">
                          <p className="flex items-center text-sm text-gray-500">
                            <TagIcon className="h-4 w-4 mr-2 text-gray-400" /> {restaurant.cuisine}
                          </p>
                           <p className="flex items-center text-sm text-gray-500">
                            <MapPinIcon className="h-4 w-4 mr-2 text-gray-400" /> {restaurant.address}
                          </p>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             )}
           </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
