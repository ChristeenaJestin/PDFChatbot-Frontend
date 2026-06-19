import { useState } from "react";
import API from "../services/api";
import "../styles/PDFUpload.css";

function PDFUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

const uploadPDF = async () => {

  if (!file) {
    alert("Select a PDF first");
    return;
  }

  const formData = new FormData();

  formData.append(
    "pdf",
    file
  );

  try {

    const res = await API.post(
      "upload-pdf/",
      formData
    );

    alert(res.data.message);

  } catch (error) {

    alert("Upload Failed");

    console.log(error);

  }

};


  return (
    <div>
      <h3>Upload PDF</h3>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button
        onClick={uploadPDF}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}

export default PDFUpload;