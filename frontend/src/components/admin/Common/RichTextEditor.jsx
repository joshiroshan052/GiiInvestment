"use client";

import React, { useRef, useEffect } from "react";
import dynamic from "next/dynamic";

// Dynamically import SunEditor to avoid SSR issues
const SunEditor = dynamic(() => import("suneditor-react"), {
  ssr: false,
  loading: () => (
    <div className="border border-gray-300 rounded-lg min-h-[200px] p-4">
      Loading editor...
    </div>
  ),
});

import "suneditor/dist/css/suneditor.min.css";

const RichTextEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);

  // Handle editor change
  const handleChange = (content) => {
    onChange(content);
  };

  // Get editor instance
  const getSunEditorInstance = (sunEditor) => {
    editorRef.current = sunEditor;
  };

  // Simplified editor configuration
  const editorConfig = {
    buttonList: [
      ["undo", "redo"],
      ["bold", "underline", "italic", "strike"],
      ["font", "fontSize", "formatBlock"],
      ["fontColor", "hiliteColor"],
      ["align", "horizontalRule", "list", "lineHeight"],
      ["table", "link"],
      ["fullScreen"],
      ["removeFormat"],
    ],
    minHeight: "200px",
    placeholder: "Type your content here...",
    resizingBar: false,
    charCounter: false,
    enterToBr: true,
    defaultStyle:
      "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; font-size: 14px;",
  };

  return (
    <div className="rich-text-editor">
      <SunEditor
        lang="en"
        setOptions={editorConfig}
        defaultValue={value || ""}
        onChange={handleChange}
        getSunEditorInstance={getSunEditorInstance}
        setContents={value || ""}
        onImageUploadBefore={(files, info, uploadHandler) => {
          // Convert image to base64
          if (files && files.length > 0) {
            const reader = new FileReader();
            reader.onload = (e) => {
              uploadHandler({
                result: [
                  {
                    url: e.target.result,
                    name: files[0].name,
                    size: files[0].size,
                  },
                ],
              });
            };
            reader.readAsDataURL(files[0]);
            return true;
          }
          return false;
        }}
      />

      <style jsx global>{`
        /* Custom styling for SunEditor */
        .sun-editor {
          border: 1px solid #d1d5db !important;
          border-radius: 0.5rem !important;
          overflow: hidden !important;
        }

        .sun-editor .se-container {
          border: none !important;
        }

        .sun-editor .se-toolbar {
          background-color: #f9fafb !important;
          border-bottom: 1px solid #d1d5db !important;
          border-top-left-radius: 0.5rem !important;
          border-top-right-radius: 0.5rem !important;
        }

        .sun-editor .se-wrapper .se-wrapper-inner {
          min-height: 200px !important;
          padding: 1rem !important;
          color: #1f2937 !important;
        }

        .sun-editor .se-btn-module-border {
          border-color: #d1d5db !important;
        }

        .sun-editor .se-btn:enabled:hover {
          background-color: #e5e7eb !important;
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;
