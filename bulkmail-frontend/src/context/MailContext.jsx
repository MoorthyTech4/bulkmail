import { createContext, useContext, useState } from "react";

const MailContext = createContext();

function MailProvider({ children }) {
  const [emailList, setEmailList] = useState([]);
  const [msg, setMsg] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | failed
  const [lastResult, setLastResult] = useState(null);

  function resetForm() {
    setEmailList([]);
    setMsg("");
    setSubject("");
    setStatus("idle");
    setLastResult(null);
  }

  return (
    <MailContext.Provider
      value={{
        emailList,
        setEmailList,
        msg,
        setMsg,
        subject,
        setSubject,
        status,
        setStatus,
        lastResult,
        setLastResult,
        resetForm,
      }}
    >
      {children}
    </MailContext.Provider>
  );
}

function useMail() {
  return useContext(MailContext);
}

export { MailProvider, useMail };
