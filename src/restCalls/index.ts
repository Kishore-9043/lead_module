import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
class Rest {
    async callApi<T>(request: AxiosRequestConfig): Promise<T | undefined> {
        try {
            const restResult: AxiosResponse<T> = await axios(request);
            return restResult?.data;
        } catch (err: any) {
            console.log('Error in Rest Call', err);
            return err;
        }
    }
}
export const restInstance = new Rest();