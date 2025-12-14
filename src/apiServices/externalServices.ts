import { BaseController } from "../controllers/baseController";
import { ExternalAPIs } from '../config';
import { restInstance } from '../restCalls';


interface DuplicateResult {
  input_lead: Record<string, any>;
  duplicates_found: number;
  duplicates: any[];
}

export interface CheckLeadDuplicateAIResponse {
  status: string;
  indexed_master_records: number;
  leads_processed: number;
  total_batches: number;
  batch_size: number;
  similarity_threshold: number;
  note: string;
  results: DuplicateResult[];
}


export class ExternalService extends BaseController {
  async CheckLeadDuplicateAI(params: Record<string, unknown> | unknown[] ): Promise<CheckLeadDuplicateAIResponse> {
    try {
      const urlPayload = JSON.parse(JSON.stringify(ExternalAPIs.CheckLeadDuplicatesAI));

      urlPayload.data = params;

      const response = await restInstance.callApi(urlPayload);

      return response as CheckLeadDuplicateAIResponse;
    } catch (error) {
      console.error("Error checking lead duplicate AI: ", error);
      throw error;
    }
  }


  async CreateLeadAi(params: Record<string, unknown>) {
    try {
      const urlPayload = JSON.parse(JSON.stringify(ExternalAPIs.CheckLeadDuplicatesAI));

      urlPayload.data = params;

      console.log("urlPayload -- ", urlPayload);

      const response = await restInstance.callApi(urlPayload);

      return response;
    } catch (error) {
      console.error("Error verifying Aadhaar: ", error);
      throw error;
    }
  }

  async UpdateLeadAi(params: Record<string, unknown>) {
    try {
      const urlPayload = JSON.parse(JSON.stringify(ExternalAPIs.CheckLeadDuplicatesAI));

      urlPayload.data = params;

      console.log("urlPayload -- ", urlPayload);

      const response = await restInstance.callApi(urlPayload);

      return response;
    } catch (error) {
      console.error("Error verifying Aadhaar: ", error);
      throw error;
    }
  }

  async GetLeadAI(params: Record<string, unknown>) {
    try {
      const urlPayload = JSON.parse(JSON.stringify(ExternalAPIs.CheckLeadDuplicatesAI));

      urlPayload.data = params;

      console.log("urlPayload -- ", urlPayload);

      const response = await restInstance.callApi(urlPayload);

      return response;
    } catch (error) {
      console.error("Error verifying Aadhaar: ", error);
      throw error;
    }
  }

  async ListLeadAI(params: Record<string, unknown>) {
    try {
      const urlPayload = JSON.parse(JSON.stringify(ExternalAPIs.CheckLeadDuplicatesAI));

      urlPayload.data = params;

      console.log("urlPayload -- ", urlPayload);

      const response = await restInstance.callApi(urlPayload);

      return response;
    } catch (error) {
      console.error("Error verifying Aadhaar: ", error);
      throw error;
    }
  }

}

export default new ExternalService();