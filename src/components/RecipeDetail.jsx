import { ChevronDown, ChevronUp, Clock, Users, X } from 'lucide-react';
import React from 'react';
import ReactStars from 'react-rating-stars-component';

const RecipeDetail = ({ recipe, isOpen, onClose }) => {
  const [isTimeExpanded, setIsTimeExpanded] = React.useState(false);

  if (!isOpen || !recipe) return null;

  const formatTime = (value) => {
    const minutes = parseInt(value);
    if (isNaN(minutes)) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const renderValue = (value) => {
    if (value === null || value === undefined) return 'N/A';
    if (typeof value === 'string' && value.trim() === '') return 'N/A';
    return value;
  };

  const nutrientLabels = {
    calories: 'Calories',
    carbohydrateContent: 'Carbohydrates',
    cholesterolContent: 'Cholesterol',
    fiberContent: 'Fiber',
    proteinContent: 'Protein',
    saturatedFatContent: 'Saturated Fat',
    sodiumContent: 'Sodium',
    sugarContent: 'Sugar',
    fatContent: 'Total Fat',
    unsaturatedFatContent: 'Unsaturated Fat',
  };

  return (
    <div
      className={`fixed inset-0 z-50 ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        className='absolute inset-0 bg-black bg-opacity-50'
        onClick={onClose}
      ></div>

      <div
        className={`fixed right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl transition-transform duration-300 ease-in-out transform overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className='flex items-center justify-between p-6 border-b bg-gray-50'>
          <div className='flex-1'>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>
              {renderValue(recipe.title)}
            </h2>
            <span className='inline-flex px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full'>
              {renderValue(recipe.cuisine)}
            </span>
          </div>
          <button
            onClick={onClose}
            className='ml-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors'
          >
            <X className='w-6 h-6' />
          </button>
        </div>

        {/* Content */}
        <div className='flex-1 overflow-y-auto p-6'>
          {/* Rating */}
          {recipe.rating !== null &&
            recipe.rating !== undefined &&
            !isNaN(Number(recipe.rating)) && (
              <div className='mb-6'>
                <h3 className='text-lg font-semibold text-gray-900 mb-2'>
                  Rating
                </h3>
                <div className='flex items-center'>
                  <ReactStars
                    count={5}
                    value={Number(recipe.rating)}
                    size={24}
                    edit={false}
                    activeColor='#fbbf24'
                    color='#d1d5db'
                  />
                  <span className='ml-3 text-lg font-medium text-gray-700'>
                    {Number(recipe.rating).toFixed(1)} out of 5
                  </span>
                </div>
              </div>
            )}

          {/* Description */}
          {recipe.description && (
            <div className='mb-6'>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>
                Description
              </h3>
              <p className='text-gray-700 leading-relaxed'>
                {recipe.description}
              </p>
            </div>
          )}

          {/* Basic Info */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
            <div className='bg-gray-50 p-4 rounded-lg'>
              <div className='flex items-center text-gray-700'>
                <Clock className='w-5 h-5 mr-2' />
                <span className='font-medium'>Total Time</span>
              </div>
              <p className='text-2xl font-bold text-gray-900 mt-1'>
                {formatTime(recipe.total_time)}
              </p>
            </div>

            <div className='bg-gray-50 p-4 rounded-lg'>
              <div className='flex items-center text-gray-700'>
                <Users className='w-5 h-5 mr-2' />
                <span className='font-medium'>Serves</span>
              </div>
              <p className='text-2xl font-bold text-gray-900 mt-1'>
                {renderValue(recipe.serves)}
              </p>
            </div>
          </div>

          {/* Time Breakdown */}
          <div className='mb-6'>
            <button
              onClick={() => setIsTimeExpanded(!isTimeExpanded)}
              className='flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors'
            >
              <h3 className='text-lg font-semibold text-gray-900'>
                Time Breakdown
              </h3>
              {isTimeExpanded ? (
                <ChevronUp className='w-5 h-5 text-gray-500' />
              ) : (
                <ChevronDown className='w-5 h-5 text-gray-500' />
              )}
            </button>

            {isTimeExpanded && (
              <div className='mt-3 grid grid-cols-2 gap-4'>
                <div className='bg-white p-3 border border-gray-200 rounded'>
                  <span className='text-sm text-gray-500 block'>Prep Time</span>
                  <span className='text-lg font-medium text-gray-900'>
                    {formatTime(recipe.prep_time)}
                  </span>
                </div>
                <div className='bg-white p-3 border border-gray-200 rounded'>
                  <span className='text-sm text-gray-500 block'>Cook Time</span>
                  <span className='text-lg font-medium text-gray-900'>
                    {formatTime(recipe.cook_time)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Nutrition Info */}
          {recipe.nutrients && typeof recipe.nutrients === 'object' && (
            <div className='mb-6'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>
                Nutrition Information
              </h3>
              <div className='bg-gray-50 rounded-lg overflow-hidden'>
                <table className='min-w-full'>
                  <tbody className='divide-y divide-gray-200'>
                    {Object.entries(nutrientLabels).map(
                      ([key, label], index) => (
                        <tr
                          key={key}
                          className={
                            index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                          }
                        >
                          <td className='px-4 py-3 text-sm font-medium text-gray-900'>
                            {label}
                          </td>
                          <td className='px-4 py-3 text-sm text-gray-700'>
                            {renderValue(recipe.nutrients[key])}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
