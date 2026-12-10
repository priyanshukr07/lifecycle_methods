import React, { useEffect, useState } from 'react';

const Login = () => {
  const [count, setCount] = useState(0);
  const [state, setState] = useState(false);

  // 1. Runs ONCE on mount (`[]` empty dependency array)
  // Cleanup runs ONCE when the component unmounts
  useEffect(() => {
    console.log("1. Mounted (runs once)");

    return () => {
      console.log("1. Unmounted (cleanup on destroy)");
    };
  }, []);

  // 2. Runs on EVERY render (no dependency array — like your original snippet)
  // Cleanup runs before the NEXT render's effect and on unmount
  useEffect(() => {
    console.log("2. Rendered (every render) | count:", count, "| state:", state);

    return () => {
      console.log("2. Cleanup before next render / unmount");
    };
  });

  // 3. Runs on mount AND whenever `count` changes (`state` changes are ignored)
  // Cleanup runs before `count` effect re-runs and on unmount
  useEffect(() => {
    console.log("3. `count` changed to:", count);

    return () => {
      console.log("3. Cleanup before `count` effect re-runs (prev count was:", count, ")");
    };
  }, [count]);

  // 4. Runs on mount AND whenever EITHER `count` OR `state` changes
  useEffect(() => {
    console.log("4. `count` or `state` updated:", { count, state });
  }, [count, state]);

  // 5. Async operation + AbortController cleanup (e.g., fetching data or timers)
  useEffect(() => {
    const controller = new AbortController();

    const timerId = setTimeout(() => {
      console.log("5. Timer fired for state:", state);
    }, 2000);

    // Example fetch pattern:
    // fetch(`/api/check?count=${count}`, { signal: controller.signal })
    //   .then((res) => res.json())
    //   .catch((err) => {
    //     if (err.name !== "AbortError") console.error(err);
    //   });

    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [state]);

  const handleIncrement = () => {
    // Tip: functional update `prev => prev + 1` avoids stale closures inside async/timers
    setCount((prev) => prev + 1);
  };

  const handleChange = () => {
    setState((prev) => !prev);
  };

  return (
    <div>
      <h1>This is Login Page</h1>
      <p>Count: {count} | State: {state ? "TRUE" : "FALSE"}</p>
      <button type="button" onClick={handleIncrement}>Increment</button>
      <button type="button" onClick={handleChange}>Change</button>
    </div>
  );
};

export default Login;