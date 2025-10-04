import { DocumentUpload } from "../DocumentUpload";

export default function DocumentUploadExample() {
  return (
    <div className="p-6 max-w-2xl">
      <DocumentUpload
        onUpload={(files) => console.log("Files uploaded:", files)}
        maxFiles={5}
      />
    </div>
  );
}
