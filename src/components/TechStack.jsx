import React from "react";

const TechStack = () => {
    return (
        <section className="w-full bg-gray-100 py-12">
            {/* Heading */}
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-gray-800">
                    TECH STACK
                </h2>
            </div>

            {/* Image */}
            <div className="flex justify-center">
                <img
                    src="/Public/images/TechStack.png" // Use correct path based on your setup
                    alt="Tech Stack Illustration"
                    className="w-full max-w-4xl object-contain"
                />
            </div>
        </section>
    );
};

export default TechStack;
