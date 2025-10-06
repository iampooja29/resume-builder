import { usePDF } from "react-to-pdf";

export const useGeneratePDF = (fileName: string = "resume.pdf") => {
  const { toPDF, targetRef } = usePDF({ filename: fileName });
  return { toPDF, targetRef };
};
