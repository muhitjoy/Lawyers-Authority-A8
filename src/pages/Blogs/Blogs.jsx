import React from 'react';
import { SlCalender } from "react-icons/sl";

const Blogs = () => {
    return (
        <div className='space-y-8'>
            <h1 className='text-3xl font-bold text-center'>Blogs</h1>
            <div className='space-y-6 shadow-lg border border-gray-400 rounded-xl p-3 mt-3' >
                <h2 className='border-b border-dashed pb-2 text-xl font-semibold'>1. What is useState and how does it work in React?</h2>
                <p className='border-b border-dashed pb-2 text-stone-600'><span className='text-purple-600'>Answer:</span> UseState is a Hook in React that allows you to add state to functional components. It returns an array with two elements: the current state value and a function to update that state. The state persists between renders, and React automatically re-renders the component when the state changes.</p>
                <SlCalender />
                <p className='text-gray-400'>Added: 4/24/2025, 11:24:00 AM</p>
            </div>
            <div className='space-y-4 shadow-lg border border-gray-400 rounded-xl p-3 mt-3' >
                <h2 className='border-b border-dashed pb-2 text-xl font-semibold'>2. What is the purpose of useEffect in React?</h2>
                <p className='border-b border-dashed pb-2 text-stone-600'><span className='text-purple-600'>Answer:</span> useEffect is a Hook that runs side effects in functional components. It can be used to perform tasks such as data fetching, updating the DOM, or subscribing to external events. It runs after every render by default, but you can control when it runs by passing an array of dependencies.</p>
                <SlCalender />
                <p className='text-gray-400'>Added: 4/24/2025, 11:24:00 AM</p>
            </div>
            <div className='space-y-4 shadow-lg border border-gray-400 rounded-xl p-3 mt-3' >
                <h2 className='border-b border-dashed pb-2 text-xl font-semibold'>3. What is a custom hook in React and when should you use one?</h2>
                <p className='border-b border-dashed pb-2 text-stone-600'><span className='text-purple-600'>Answer:</span> A custom hook is a JavaScript function that allows you to reuse logic across multiple components in React. It’s a way to abstract away logic that can be shared between components, and it helps to keep your code modular and clean. You should use a custom hook when you have logic that is used in multiple places in your application.</p>
                <SlCalender />
                <p className='text-gray-400'>Added: 4/24/2025, 11:24:00 AM</p>
            </div>
            <div className='space-y-4 shadow-lg border border-gray-400 rounded-xl p-3 mt-3' >
                <h2 className='border-b border-dashed pb-2 text-xl font-semibold'>4. Difference between controlled and uncontrolled components. Which one is better?</h2>
                <p className='border-b border-dashed pb-2 text-stone-600'><span className='text-purple-600'>Answer:</span> In React, the key difference between controlled and uncontrolled components lies in how they handle form data. Controlled components are those where the form input values are managed by React through component state. The state is updated via event handlers like onChange, and the value of each input is bound to the state. </p>
                <SlCalender />
                <p className='text-gray-400'>Added: 4/24/2025, 11:24:00 AM</p>
            </div>
            <div className='space-y-4 shadow-lg border border-gray-400 rounded-xl p-3 mt-3' >
                <h2 className='border-b border-dashed pb-2 text-xl font-semibold'>5. Tell us something about useFormStatus() in React.</h2>
                <p className='border-b border-dashed pb-2 text-stone-600'><span className='text-purple-600'>Answer:</span> useFormStatus is a React Hook introduced in React 18, designed to work with forms. It provides information about the form’s status, such as whether the form is submitting or whether the submission was successful. It's a helpful tool for managing the state of forms, especially when dealing with form submission logic.</p>
                <SlCalender />
                <p className='text-gray-400'>Added: 4/24/2025, 11:24:00 AM</p>
            </div>

        </div>
    );
};

export default Blogs;