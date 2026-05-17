import React, { useState } from 'react';
import axios from 'axios';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = (e) => setFile(e.target.files?.[0] ?? null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Select a file first');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    try {
      setUploading(true);
      // adjust endpoint as needed (backend must accept multipart/form-data)
      const res = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Upload successful');
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload a file</h2>
      <form style={{marginTop: "20px", background: "transparent"}} onSubmit={handleSubmit}>
        <input type="file" onChange={handleFile} />
        <div style={{ marginTop: 12 }}>
          <button type="submit" disabled={uploading}>
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </form>
    </div>
  );
}