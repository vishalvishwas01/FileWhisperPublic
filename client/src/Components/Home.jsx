import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { handleError, handleSucess } from "../utils/utils";
import { motion } from "framer-motion";
import { ToastContainer } from "react-toastify";
import formatResponse from "../utils/formatResponse";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

function Home() {
  const [loggedInUser, setLoggedInUser] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatResponse, setChatResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [animatedResponse, setAnimatedResponse] = useState("");
  const [uploadedFile, setUploadedFile] = useState(
    localStorage.getItem("uploadedFile") || ""
  );
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const name = localStorage.getItem("name");
    if (!name) navigate("/login");
    setLoggedInUser(name);
  }, []);

  const handleLogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("uploadedFile");
    handleSucess("Logged out successfully");
    setTimeout(() => navigate("/login"), 1000);
    setLoggedInUser("");
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return handleError("Please select a file");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("userName", loggedInUser);

    setUploading(true);
    setUploadProgress(0); // new state for progress

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "http://localhost:8000/file/upload", true);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(percent);
      }
    };

    xhr.onload = () => {
      setUploading(false);
      if (xhr.status === 200) {
        const result = JSON.parse(xhr.responseText);
        if (result.success) {
          handleSucess(result.message);
          setUploadedFile(result.fileName);
          localStorage.setItem("uploadedFile", result.fileName);
        } else {
          handleError(result.error || "Upload failed");
        }
      } else {
        handleError("Server error during upload");
      }
    };

    xhr.onerror = () => {
      setUploading(false);
      handleError("Network error during upload");
    };

    xhr.send(formData);
  };

  const handleDeleteFile = async () => {
    try {
      const response = await fetch("http://localhost:8000/file/delete", {
        method: "DELETE",
      });
      const result = await response.json();
      if (result.success) {
        handleSucess(result.message);
        setUploadedFile("");
        localStorage.removeItem("uploadedFile");
      } else {
        handleError(result.error || "Delete failed");
      }
    } catch (err) {
      handleError("Server error during delete");
    }
  };

  const handleChat = async () => {
    if (!chatInput.trim()) return handleError("Enter a question");

    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: chatInput }),
      });

      const result = await response.json();
      if (result.success) {
        const cleanedAnswer = result.answer.replace(/\*/g, "");
        setChatResponse(cleanedAnswer);

        setAnimatedResponse("");
        let i = 0;
        const interval = setInterval(() => {
          setAnimatedResponse((prev) => prev + cleanedAnswer.charAt(i));
          i++;
          if (i >= cleanedAnswer.length) clearInterval(interval);
        }, 300);
      } else {
        handleError(result.error || "Failed to get response");
      }
    } catch (err) {
      handleError("Server error during chat");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const name = localStorage.getItem("name");
    if (!name) {
      navigate("/login");
      return;
    }
    setLoggedInUser(name);

    // Fetch file status for this user
    fetch(`http://localhost:8000/file/status/${name}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUploadedFile(data.fileName);
          localStorage.setItem("uploadedFile", data.fileName); // keep in sync
        } else {
          setUploadedFile("");
          localStorage.removeItem("uploadedFile");
        }
      })
      .catch(() => {
        handleError("Error checking file status");
      });
  }, []);




  return (
    <div className="w-full min-h-screen bg-gray-700 flex flex-col items-center justify-center p-6 box-border overflow-hidden">
      {/* <div class="absolute top-0 z-[5] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div> */}
      <div className="z-10 w-full max-w-3xl bg-violet-900 rounded-xl shadow-lg p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-300">
            Welcome, {loggedInUser}
          </h1>
          <button
            onClick={handleLogOut}
            className="cursor-pointer px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Log Out
          </button>
        </div>

        {/* File Upload */}
        <div className=" p-4 rounded-lg bg-gray-400 shadow-2xl">
          <h2 className="text-lg font-semibold mb-2">
            Upload Document (PDF or DOCX)
          </h2>
          {!uploadedFile ? (
            <>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileUpload}
                className="block cursor-pointer w-auto text-sm text-gray-700 rounded-lg bg-gray-300 px-2"
              />
              {uploading && (
                <div className="mt-2 w-full">
                  <div className="h-2 bg-gray-300 rounded">
                    <div
                      className="h-2 bg-blue-500 rounded"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">
                    {uploadProgress}% uploaded
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span>
                {uploadedFile.endsWith(".pdf") ? "📄 PDF File" : "📝 DOC File"}:{" "}
                {uploadedFile}
              </span>
              <button
                onClick={handleDeleteFile}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 transition-colors duration-300 cursor-pointer text-white rounded text-center flex justify-center items-center"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="shadow-2xl p-4 rounded-lg bg-gray-400 space-y-4">
          <h2 className="text-lg font-semibold">
            Ask a Question About the Document
          </h2>
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !isLoading) {
                handleChat();
              }
            }}
            placeholder="Say hello to yout AI assistant..."
            className="w-full px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-300"
          />
          <button
            onClick={handleChat}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-500 text-white cursor-pointer rounded hover:bg-blue-600"
          >
            {isLoading ? "Thinking..." : "Ask"}
          </button>
          {isLoading ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-4 p-4 bg-gray-300 rounded shadow"
            >
              <h3 className="font-semibold text-gray-700 mb-2">AI Response:</h3>
              <Skeleton count={5} />
            </motion.div>
          ) : (
            chatResponse && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mt-4 p-4 bg-gray-300 rounded shadow"
              >
                <h3 className="font-semibold text-gray-700 mb-2">AI Response:</h3>
                <div className="text-gray-800 whitespace-pre-line">
                  {formatResponse(chatResponse)}
                </div>
              </motion.div>
            )
          )}
        </div>
      <div className="text-white ">
      © 2025 FileWhisper. Licensed under the GNU AGPL v3.
      </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Home;
