'use client'
import React, { useEffect, useState } from "react";


const statistics = [
  { label: "Market sayı", icon: "🏪", target: 137 },
  { label: "Region", icon: "🗺️", target: 11 },
  { label: "Məhsul sayı", icon: "🛒", target: 50000, suffix: "+" },
  { label: "Əməkdaş sayı", icon: "👤", target: 5500, suffix: "+" },
];

const CounterCard = ({ label, icon, target, suffix = "" }: any) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = target / (duration / 10);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        clearInterval(timer);
        setCount(target);
      } else {
        setCount(Math.floor(start));
      }
    }, 10);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="w-full  bg-white rounded-xl shadow-sm p-6 text-center flex flex-col justify-between items-center border">
      <div className="text-4xl text-green-800 font-bold">
        {count}
        {suffix}
      </div>
      <div className="flex justify-between items-center w-full text-gray-500 mt-4">
        <span className="text-lg">{label}</span>
        <span className="text-green-500 text-xl">{icon}</span>
      </div>
    </div>
  );
};

const StatisticsSection = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-green-800 mb-2">Bizim göstəricilər</h2>
      <p className="text-lg text-green-900 mb-6">
        Biz yeni imkanlar axtarırıq və digərlərinin bilmədikləri yerlərə getməyə hazırıq.
      </p>
      <div className="flex flex-row gap-4">
        {statistics.map((stat, index) => (
          <CounterCard key={index} {...stat} />
        ))}
      </div>
    </div>
  );
};

export default StatisticsSection;
