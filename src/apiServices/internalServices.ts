
import { InternalAPIs } from '../configs';
import { restInstance } from '../restCalls';
class InternalServices {
    static async sendMail(data: any): Promise<void> {
        try {
            const urlPayload = JSON.parse(JSON.stringify(InternalAPIs.sendMail));
            urlPayload.data = data;
            console.log("khbg",urlPayload.data)
            const resp = await restInstance.callApi(urlPayload);
            console.log({ resp });
        } catch (err: any) {
            console.log('>>>>>>', err.message);
            throw new Error(err.message);
        }
    }

    static async sendSMS(data: any): Promise<void> {
        try {
            const urlPayload = JSON.parse(JSON.stringify(InternalAPIs.sendSMS));
            urlPayload.data = data;
            const resp = await restInstance.callApi(urlPayload);
            console.log({ resp });
        } catch (err: any) {
            console.log('>>>>>>', err.message);
            throw new Error(err.message);
        }
    }

    static async sendWhatsappMessage(data: any): Promise<void> {
        try {
            const urlPayload = JSON.parse(JSON.stringify(InternalAPIs.sendWhatsappMessage));
            urlPayload.data = data;
            const resp = await restInstance.callApi(urlPayload);
            console.log({ resp });
        } catch (err: any) {
            console.log('>>>>>>', err.message);
            throw new Error(err.message);
        }
    }

    static async uploadDoc(data: any){
        try {
            const urlPayload = JSON.parse(JSON.stringify(InternalAPIs.uploadDoc));
            urlPayload.data = data;
            const resp = await restInstance.callApi(urlPayload);
            console.log({ resp });
            return resp
        } catch (err: any) {
            console.log('>>>>>>', err.message);
            throw new Error(err.message);
        }
    }

    static async createNotification(data: any) {
        try {
            const urlPayload = JSON.parse(JSON.stringify(InternalAPIs.createNotification));
            urlPayload.data = data;
            const resp = await restInstance.callApi(urlPayload);
            console.log({ resp });
            return resp
        } catch (err: any) {
            console.log('>>>>>>', err.message);
            throw new Error(err.message);
        }
    }
}

export default InternalServices;