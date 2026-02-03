'use client'

import React, { useState, useEffect } from "react";

function Globals() {
    const [page, setPage] = useState(1);
    const totalPages = 4;

    const goPrev = () => {
        if (page > 1) setPage(page - 1);
    };

    const goNext = () => {
        if (page < totalPages) setPage(page + 1);
    };
    const goHome = () => {
        setPage(1);
    };
    const CreateAccount = () => {
        setPage(3);
    };
    const SignIn = () => {
        setPage(2);
    };

    const [profileImage, setProfileImage] = useState("/picture.png");
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        phone: "",
        password: "",
        company: "",
        agency: ""
    });

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const [accountDetails, setAccountDetails] = useState({
        fullname: "Marry Doe",
        email: "marrydoe@gmail.com",
        password: ""
    });

    const handleLoginChange = (e) => {
        const { id, value } = e.target;
        setLoginData(prev => ({ ...prev, [id]: value }));
    };

    const handleInputChange = (e) => {
        const { id, value, name, type } = e.target;
        if (type === 'radio') {
            setFormData(prev => ({ ...prev, [name]: value }));
        } else {
            // Map IDs to state keys
            let key = id;
            if (id === 'signup_email') key = 'email';
            if (id === 'signup_password') key = 'password';

            if (key) {
                setFormData(prev => ({ ...prev, [key]: value }));
            }
        }
    };

    const handleCreateAccount = (e) => {
        e.preventDefault();
        setAccountDetails(formData);
        localStorage.setItem("popx_userInfo", JSON.stringify(formData));
        setFormData({
            fullname: "",
            email: "",
            phone: "",
            password: "",
            company: "",
            agency: ""
        });
        setPage(4);
    };

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        const savedUserHTML = localStorage.getItem("popx_userInfo");

        if (savedUserHTML) {
            const savedUser = JSON.parse(savedUserHTML);
            if (savedUser.email && savedUser.password &&
                loginData.email === savedUser.email &&
                loginData.password === savedUser.password) {

                setAccountDetails(savedUser);
                setLoginData({
                    email: "",
                    password: ""
                });
                setPage(4);
                return;
            }
        }

        alert("Invalid credentials or no account created yet. Please create an account first.");
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setProfileImage(imageUrl);
        }
    };

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#ffffff',
            overflow: 'hidden',
            position: 'relative',
            paddingBottom: '70px'
        }}>

            {/* Mobile App Container - Pixel Perfect */}
            <div style={{
                width: '300px',
                height: 'calc(100vh - 130px)',
                maxHeight: '732px',
                background: '#F7F8F9',
                borderRadius: '0px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative'
            }}>

                {/* Content Area */}
                <div style={{
                    flex: 1,
                    padding: '10px',
                    paddingBottom: '10px',
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    scrollBehavior: 'smooth',
                    WebkitOverflowScrolling: 'touch'
                }}
                    className="custom-scrollbar"
                >
                    {page === 1 && (
                        <div className="flex flex-col justify-end h-full">
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Welcome to PopX
                            </h1>
                            <p style={{
                                font: 'normal normal normal 18px Rubik',
                                letterSpacing: '0px',
                                color: '#1D2226',
                                opacity: 0.6,
                                textAlign: 'left',
                                marginBottom: '24px'
                            }}>
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, perferendis.
                            </p>

                            <div className="space-y-3 w-full">
                                <button onClick={CreateAccount} className="w-full py-2 rounded-md bg-violet-600 hover:bg-violet-700 text-white font-semibold transition cursor-pointer">
                                    Create Account
                                </button>
                                <button onClick={SignIn} className="w-full py-2 rounded-md bg-purple-200 text-purple-800 font-semibold hover:bg-purple-300 transition cursor-pointer">
                                    Already Registered? Login
                                </button>
                            </div>
                        </div>
                    )}

                    {page === 2 && (
                        <div className="text-left">
                            <h1 className="text-xl font-bold text-gray-900 mb-2">
                                Signin to your PopX account
                            </h1>
                            <p className="text-gray-500 text-sm mb-4">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            </p>

                            <form className="space-y-3" onSubmit={handleLoginSubmit}>
                                <div className="relative mt-6">
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Enter email address"
                                        value={loginData.email}
                                        onChange={handleLoginChange}
                                        className="peer w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-600 focus:border-violet-600 bg-transparent placeholder-transparent focus:placeholder-gray-400 text-gray-900"
                                    />
                                    <label
                                        htmlFor="email"
                                        className="absolute left-3 transition-all duration-200 pointer-events-none bg-[#F7F8F9] px-1
                                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent
                                                 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-violet-600 peer-focus:bg-[#F7F8F9]
                                                 peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-violet-600 peer-not-placeholder-shown:bg-[#F7F8F9]"
                                    >
                                        Email Address
                                    </label>
                                </div>

                                <div className="relative mt-6">
                                    <input
                                        type="password"
                                        id="password"
                                        placeholder="Enter password"
                                        value={loginData.password}
                                        onChange={handleLoginChange}
                                        className="peer w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-600 focus:border-violet-600 bg-transparent placeholder-transparent focus:placeholder-gray-400 text-gray-900"
                                    />
                                    <label
                                        htmlFor="password"
                                        className="absolute left-3 transition-all duration-200 pointer-events-none bg-[#F7F8F9] px-1
                                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent
                                                 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-violet-600 peer-focus:bg-[#F7F8F9]
                                                 peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-violet-600 peer-not-placeholder-shown:bg-[#F7F8F9]"
                                    >
                                        Password
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!loginData.email || !loginData.password}
                                    className={`w-full py-2 rounded-md font-semibold text-white transition-colors duration-200 ${(!loginData.email || !loginData.password)
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-violet-600 hover:bg-violet-700 cursor-pointer'
                                        }`}
                                >
                                    Login
                                </button>
                            </form>
                        </div>
                    )}


                    {page === 3 && (
                        <div className="text-left flex flex-col min-h-full">
                            <h1 className="text-xl font-bold text-gray-900 mb-4">
                                Create your PopX account
                            </h1>

                            <form className="space-y-3 flex flex-col flex-1" onSubmit={handleCreateAccount}>
                                <div className="relative mt-2">
                                    <input
                                        type="text"
                                        id="fullname"
                                        placeholder="Enter full name"
                                        value={formData.fullname}
                                        onChange={handleInputChange}
                                        className="peer w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-600 focus:border-violet-600 bg-transparent placeholder-transparent focus:placeholder-gray-400 text-gray-900"
                                    />
                                    <label
                                        htmlFor="fullname"
                                        className="absolute left-3 transition-all duration-200 pointer-events-none bg-[#F7F8F9] px-1
                                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent
                                                 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-violet-600 peer-focus:bg-[#F7F8F9]
                                                 peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-violet-600 peer-not-placeholder-shown:bg-[#F7F8F9]"
                                    >
                                        Full Name <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative mt-2">
                                    <input
                                        type="text"
                                        id="phone"
                                        placeholder="Enter phone number"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="peer w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-600 focus:border-violet-600 bg-transparent placeholder-transparent focus:placeholder-gray-400 text-gray-900"
                                    />
                                    <label
                                        htmlFor="phone"
                                        className="absolute left-3 transition-all duration-200 pointer-events-none bg-[#F7F8F9] px-1
                                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent
                                                 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-violet-600 peer-focus:bg-[#F7F8F9]
                                                 peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-violet-600 peer-not-placeholder-shown:bg-[#F7F8F9]"
                                    >
                                        Phone number <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative mt-2">
                                    <input
                                        type="email"
                                        id="signup_email"
                                        placeholder="Enter email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="peer w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-600 focus:border-violet-600 bg-transparent placeholder-transparent focus:placeholder-gray-400 text-gray-900"
                                    />
                                    <label
                                        htmlFor="signup_email"
                                        className="absolute left-3 transition-all duration-200 pointer-events-none bg-[#F7F8F9] px-1
                                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent
                                                 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-violet-600 peer-focus:bg-[#F7F8F9]
                                                 peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-violet-600 peer-not-placeholder-shown:bg-[#F7F8F9]"
                                    >
                                        Email address <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative mt-2">
                                    <input
                                        type="password"
                                        id="signup_password"
                                        placeholder="Enter password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className="peer w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-600 focus:border-violet-600 bg-transparent placeholder-transparent focus:placeholder-gray-400 text-gray-900"
                                    />
                                    <label
                                        htmlFor="signup_password"
                                        className="absolute left-3 transition-all duration-200 pointer-events-none bg-[#F7F8F9] px-1
                                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent
                                                 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-violet-600 peer-focus:bg-[#F7F8F9]
                                                 peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-violet-600 peer-not-placeholder-shown:bg-[#F7F8F9]"
                                    >
                                        Password <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="relative mt-2">
                                    <input
                                        type="text"
                                        id="company"
                                        placeholder="Enter company name"
                                        value={formData.company}
                                        onChange={handleInputChange}
                                        className="peer w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-600 focus:border-violet-600 bg-transparent placeholder-transparent focus:placeholder-gray-400 text-gray-900"
                                    />
                                    <label
                                        htmlFor="company"
                                        className="absolute left-3 transition-all duration-200 pointer-events-none bg-[#F7F8F9] px-1
                                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent
                                                 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-violet-600 peer-focus:bg-[#F7F8F9]
                                                 peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-violet-600 peer-not-placeholder-shown:bg-[#F7F8F9]"
                                    >
                                        Company name
                                    </label>
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-gray-700 mb-2">
                                        Are you an Agency? <span className="text-red-500">*</span>
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <label className="flex items-center gap-2">
                                            <input type="radio" name="agency" value="yes" checked={formData.agency === 'yes'} onChange={handleInputChange} className="text-violet-600" />
                                            Yes
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input type="radio" name="agency" value="no" checked={formData.agency === 'no'} onChange={handleInputChange} className="text-violet-600" />
                                            No
                                        </label>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!formData.fullname || !formData.phone || !formData.email || !formData.password || !formData.agency}
                                    className={`w-full mt-auto py-2 px-6 rounded-md font-semibold text-white transition-colors duration-200 ${(!formData.fullname || !formData.phone || !formData.email || !formData.password || !formData.agency)
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-violet-600 hover:bg-violet-700 cursor-pointer'
                                        }`}
                                >
                                    Create Account
                                </button>
                            </form>
                        </div>
                    )}


                    {page === 4 && (
                        <div className="text-left flex flex-col h-full">
                            <div className="bg-white -mx-[10px] -mt-[10px] px-4 py-4 mb-2">
                                <h1 className="text-xl font-bold text-gray-900">
                                    Account Settings
                                </h1>
                            </div>

                            <div className="p-3 rounded-md flex items-center gap-4 mb-0">
                                <div className="relative">
                                    <img
                                        src={profileImage}
                                        alt="profile"
                                        className="w-20 h-20 rounded-full object-cover"
                                    />
                                    <label htmlFor="profile-upload" className="absolute bottom-0 right-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-blue-700 transition">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-white">
                                            <path d="M12 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm8-5h-3.17L15 6H9L7.17 8.5H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-10c0-1.1-.9-2-2-2zm-8 13c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
                                        </svg>
                                    </label>
                                    <input type="file" id="profile-upload" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800">{accountDetails.fullname || "Marry Doe"}</p>
                                    <p className="text-gray-600 text-sm">{accountDetails.email || "marrydoe@gmail.com"}</p>
                                </div>
                            </div>

                            <p className="text-gray-500 text-xs leading-relaxed mb-3">
                                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
                                Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
                                Erat, Sed Diam
                            </p>

                            <p className="border-b border-dashed border-gray-400"></p>

                            <div className="mt-auto border-b border-dashed border-gray-400 mb-3"></div>

                        </div>
                    )}
                </div>

            </div>

            {/* Navigation Controls - Full Width at Bottom */}
            <div style={{
                width: '100%',
                padding: '20px 0',
                borderTop: '1px solid #E5E7EB',
                background: '#ffffff',
                position: 'fixed',
                bottom: 0,
                left: 0
            }}>
                <div className="flex items-center justify-center gap-8">
                    <button onClick={goHome} className="text-gray-500 hover:text-gray-700 cursor-pointer">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            className="w-5 h-5"
                        >
                            <path d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75h-5.25v-6h-6v6H3.75A.75.75 0 013 21V9.75z" />
                        </svg>
                    </button>

                    <button
                        onClick={goPrev}
                        className="text-gray-500 hover:text-gray-700 disabled:opacity-40 cursor-pointer"
                        disabled={page === 1}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="w-5 h-5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <span className="text-sm text-gray-600">
                        {page} of {totalPages}
                    </span>

                    <button
                        onClick={goNext}
                        className="text-gray-500 hover:text-gray-700 disabled:opacity-40 cursor-pointer"
                        disabled={page === totalPages}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="w-5 h-5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

        </div>
    );
}

export default Globals;
