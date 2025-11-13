import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import AccountNav from '@/components/ui/AccountNav';
import PlaceCard from '@/components/ui/PlaceCard';
import Spinner from '@/components/ui/Spinner';
import axiosInstance from '@/utils/axios';

const PreviouslyVisitedPage = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPreviouslyVisited = async () => {
      try {
        const { data } = await axiosInstance.get('/bookings/previously-visited');
        setPlaces(data.places || []);
        setLoading(false);
      } catch (error) {
        console.log('Error: ', error);
        setLoading(false);
      }
    };
    getPreviouslyVisited();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="flex flex-col items-center">
      <AccountNav />
      <div className="w-full px-4">
        <h1 className="my-6 text-3xl font-semibold">Previously Visited Places</h1>
        {places.length > 0 ? (
          <div className="grid grid-cols-1 justify-items-center gap-4 py-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {places.map((place) => (
              <PlaceCard place={place} key={place._id} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-center">
              <h3 className="pt-6 text-2xl font-semibold">
                No places visited yet!
              </h3>
              <p className="mt-2 text-gray-600">
                Start exploring amazing places and they'll appear here after your stay.
              </p>
              <Link to="/" className="mt-6 inline-block">
                <div className="flex w-48 justify-center rounded-lg border border-black p-3 text-lg font-semibold hover:bg-gray-50">
                  Start Exploring
                </div>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviouslyVisitedPage;

