import axios, { Axios, AxiosError } from "axios";
export const getEmail = async (data: {
  resume_text: string;
  job_description: string;
}) => {
  try {
    const res = await axios.post(
      "https://shivgitcode.app.n8n.cloud/webhook-test/get-email",
      { resume_text: data.resume_text, job_description: data.job_description },
    );
    if (res.status === 200) {
      const data = res.data;
      return data;
    }
  } catch (error) {
    if (error instanceof AxiosError) throw new Error(error.message);
  }
};
