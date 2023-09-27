import axios from 'axios';
import { ISignIn } from '../../shared/ISignIn'
import { ISignUp } from '../../shared/ISignUp'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const userUrl = `${BASE_URL}/user`

async function getUsers(): Promise<ISignUp[]> {
    const response = await axios.get<ISignUp[]>(userUrl);
    return response.data;
}

async function updateUserName(userId: number, fullName: string): Promise<ISignUp> {
    const response = await axios.put<ISignUp>(`${userUrl}/${userId}`, { fullName });
    return response.data;
}

async function updateUserEmail(userId: number, email: string): Promise<ISignUp> {
    const response = await axios.put<ISignUp>(`${userUrl}/${userId}`, { email });
    return response.data;
}

