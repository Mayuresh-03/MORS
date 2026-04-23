import React, { useState } from 'react';

const UserProfile = () => {
  const [activeSection, setActiveSection] = useState('profileInfo');

  const saveProfile = () => {
    // Handle profile data saving here
    console.log('Profile saved!');
  };

  const registerSeller = () => {
    // Handle seller registration here
    console.log('Seller registered!');
  };

  const profileFields = [
    { label: 'First Name', type: 'text', id: 'firstName', value: 'Bhau' },
    { label: 'Last Name', type: 'text', id: 'lastName', value: 'Kadam' },
    { label: 'Email', type: 'email', id: 'email', value: 'example@example.com' },
    { label: 'Age', type: 'number', id: 'age', value: '25' },
    { label: 'Gender', type: 'select', id: 'gender', value: 'male', options: ['Male', 'Female', 'Other'] },
    { label: 'Address', type: 'text', id: 'address', value: '123 Main St, Cityville' },
    { label: 'State', type: 'select', id: 'state', value: '', options: ['Select State', 'Andhra Pradesh', 'Karnataka', 'Maharashtra'] },
    { label: 'Country', type: 'text', id: 'country', value: 'India', readOnly: true },
    { label: 'Pin Code', type: 'text', id: 'pincode', value: '123456' },
  ];

  // Function to render form fields dynamically
  const renderFields = (fields) => {
    return fields.map((field) => {
      if (field.type === 'select') {
        return (
          <div key={field.id} className="flex flex-row space-x-2">
            <label htmlFor={field.id} className="block text-sm font-medium text-gray-700">
              {field.label}
            </label>
            <select
              id={field.id}
              name={field.id}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm py-3 px-4"
              defaultValue={field.value}
            >
              {field.options.map((option, index) => (
                <option key={index} value={option.toLowerCase()}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );
      } else {
        return (
          <div key={field.id} className="flex flex-row space-x-2">
            <label htmlFor={field.id} className="block text-sm font-medium text-gray-700">
              {field.label}
            </label>
            <input
              type={field.type}
              id={field.id}
              name={field.id}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm py-3 px-4"
              value={field.value}
              readOnly={field.readOnly || false}
            />
          </div>
        );
      }
    });
  };

  const contentMap = {
    profileInfo: (
      <div>
        <h2>Profile Information</h2>
        <form>
          <div className="flex flex-col space-y-4">
            {renderFields(profileFields)}
            <button
              type="button"
              onClick={saveProfile}
              className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    ),
  };

  const showContent = (section) => {
    setActiveSection(section);
  };

  return (
    <div className="container mx-auto px-6 py-16 mt-16">
      <div className="flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-10">
        <aside className="w-full lg:w-1/4">
          <div className="text-center">
            <img src="2.avif" alt="User Avatar" className="rounded-full w-32 mx-auto mb-4" />
            <h2 className="text-xl font-semibold">Bhau Kadam</h2>
            <p className="text-black">BhauKadam@gmail.com</p>
          </div>
          <div className="grid grid-cols-1 gap-4 mt-6">
            <button
              className={`bg-cyan-500 hover:bg-cyan-700 text-white py-2 px-4 rounded ${activeSection === 'profileInfo' ? 'bg-blue-500' : ''}`}
              onClick={() => showContent('profileInfo')}
            >
              Profile Info
            </button>
            <button
              className={`bg-cyan-500 hover:bg-cyan-700 text-white py-2 px-4 rounded ${activeSection === 'orders' ? 'bg-blue-500' : ''}`}
              onClick={() => showContent('orders')}
            >
              Orders
            </button>
            <button
              className={`bg-cyan-500 hover:bg-cyan-700 text-white py-2 px-4 rounded ${activeSection === 'seller' ? 'bg-blue-500' : ''}`}
              onClick={() => showContent('seller')}
            >
              Seller
            </button>
            <button
              className={`bg-cyan-500 hover:bg-cyan-700 text-white py-2 px-4 rounded ${activeSection === 'contacts' ? 'bg-blue-500' : ''}`}
              onClick={() => showContent('contacts')}
            >
              Contacts
            </button>
            <button
              className={`bg-cyan-500 hover:bg-cyan-700 text-white py-2 px-4 rounded ${activeSection === 'security' ? 'bg-blue-500' : ''}`}
              onClick={() => showContent('security')}
            >
              Security
            </button>
          </div>
        </aside>

        <section id="content" className="w-full lg:w-1/2 bg-white p-6 rounded-lg shadow flex-grow">
          {contentMap[activeSection]}
        </section>

        <aside className="w-full lg:w-1/4 bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Membership Plans</h2>
          {/* ... membership plans */}
        </aside>
      </div>
    </div>
  );
};


export default UserProfile;