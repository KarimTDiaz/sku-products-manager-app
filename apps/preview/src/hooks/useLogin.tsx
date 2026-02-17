import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";

type LoginState = {
    status: 'idle' | 'loading' | 'success' | 'error';
    error: string | null;
}

export const useLogin = () => {
    const [state, setState] = useState<LoginState>({
        status: 'idle',
        error: null,
    });
    const login = async (email: string, password: string) => {
        try {
            setState({ ...state, status: 'loading' });
            const auth = getAuth();
            await signInWithEmailAndPassword(auth, email, password);
            setState({ ...state, status: 'success' });
        } catch (err: any) {
            console.error(err);
            setState({ ...state, error: AUTH_ERRORS[err.code as keyof typeof AUTH_ERRORS]?.message ?? 'Unknown error' });
        }
    };
    return { login, status: state.status, error: state.error };
};


export const AUTH_ERRORS = {
    'auth/email-already-in-use': {
        message: 'Email has alredy been used'
    },
    'auth/user-not-found': {
        message: 'Email not registered'
    },
    'auth/wrong-password': {
        message: 'Invalid password'
    }
};

