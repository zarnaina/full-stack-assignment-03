
import { useEffect, useState } from "react";

function useAsync(asyncFn) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;

        async function loadData() {
            try {
                setLoading(true);

                const result = await asyncFn();

                if (active) {
                    setData(result);
                    setError(null);
                }
            } catch (err) {
                if (active) {
                    setError(err.message);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadData();

        return () => {
            active = false;
        };
    }, [asyncFn]);

    return { data, loading, error };
}

export default useAsync;
