export const Meeting = () => {
  return (
    <div className="flex justify-center">
      <iframe
        src="https://cal.com/renil-garala-newra0/30min"
        width="800"
        height="700"
        style={{
            overflow: "hidden",
            
        }}
        allow="camera; microphone; fullscreen; speaker; display-capture"
      ></iframe>
    </div>
  );
};
