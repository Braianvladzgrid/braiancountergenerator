import React, { useEffect, useMemo, useState } from "react";

export default function SecondsCounter({ initialSeconds = 0 }) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const digits = useMemo(() => {
    return String(seconds).padStart(6, "0").split("");
  }, [seconds]);

  return (
    <div className="d-flex justify-content-center mt-4">
      <div className="d-flex align-items-center gap-2 bg-dark text-white px-3 py-2 rounded">
        <div className="px-2 fs-3">
          <i className="far fa-clock" aria-hidden="true"></i>
          <span className="visually-hidden">clock</span>
        </div>

        {digits.map((digit, index) => (
          <div
            key={index}
            className="bg-secondary text-white px-3 py-2 rounded fs-3 fw-bold"
          >
            {digit}
          </div>
        ))}
      </div>
    </div>
  );
}
