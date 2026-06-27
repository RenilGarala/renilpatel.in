export const Meeting = () => {
  return (
    <div className="flex justify-center w-full px-4 md:px-0">
      <iframe
        src="https://cal.com/renil-garala-newra0/30min"
        className="w-full max-w-[800px]"
        height="700"
        style={{
            overflow: "hidden",
        }}
        allow="camera; microphone; fullscreen; speaker; display-capture"
      ></iframe>
    </div>
  );
};
