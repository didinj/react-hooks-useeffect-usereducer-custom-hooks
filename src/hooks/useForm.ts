// src/hooks/useForm.ts
import { useState } from 'react';

type FormValues<T> = {
    [K in keyof T]: T[K];
};

export function useForm<T extends Record<string, any>>(initialValues: T) {
    const [values, setValues] = useState<FormValues<T>>(initialValues);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const target = e.target as HTMLInputElement;
        const { name, value, type, checked } = target;

        setValues(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    }

    function reset() {
        setValues(initialValues);
    }

    return { values, handleChange, reset, setValues };
}
