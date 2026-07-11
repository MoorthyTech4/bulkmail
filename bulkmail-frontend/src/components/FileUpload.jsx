import * as XLSX from "xlsx";
import { useMail } from "../context/MailContext";

function FileUpload() {
  const { emailList, setEmailList } = useMail();

  function handlefile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
      const data = e.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const parsed = XLSX.utils.sheet_to_json(worksheet, { header: "A" });
      const totalmail = parsed.map(function (item) {
        return item.A;
      });
      setEmailList(totalmail);
    };

    reader.readAsBinaryString(file);
  }

  function handleclear() {
    setEmailList([]);
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="text-slate-300 text-sm font-medium">
        Upload Recipient List (.xlsx)
      </label>

      <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-600 hover:border-indigo-500 rounded-xl py-8 px-4 cursor-pointer transition-all bg-slate-800/50 hover:bg-slate-800">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="17,8 12,3 7,8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <p className="text-slate-400 text-sm mt-2">
          {emailList.length > 0
            ? `✓ ${emailList.length} emails loaded`
            : "Click to upload or drag and drop"}
        </p>
        <p className="text-slate-600 text-xs mt-1">.xlsx files only — column A = emails</p>
        <input type="file" accept=".xlsx" className="hidden" onChange={handlefile} />
      </label>

      {emailList.length > 0 && (
        <div className="flex items-center justify-between bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
            <span className="text-indigo-300 text-sm font-medium">
              {emailList.length} recipients ready
            </span>
          </div>
          <button
            onClick={handleclear}
            className="text-slate-500 hover:text-red-400 text-xs transition-all"
          >
            Clear
          </button>
        </div>
      )}

      {emailList.length > 0 && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 max-h-32 overflow-y-auto">
          {emailList.slice(0, 10).map(function (email, idx) {
            return (
              <p key={idx} className="text-slate-400 text-xs py-0.5">
                {email}
              </p>
            );
          })}
          {emailList.length > 10 && (
            <p className="text-slate-600 text-xs mt-1">
              +{emailList.length - 10} more...
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default FileUpload;
