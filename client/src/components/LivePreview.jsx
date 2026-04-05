function LivePreview({ code }) {
  if (!code) {
    return (
      <div className="preview-empty">
        <p className="preview-empty-icon">&#9672;</p>
        <p className="preview-empty-title">Your app will appear here</p>
        <p className="preview-empty-subtitle">Describe what you want to build in the chat</p>
      </div>
    );
  }

  return (
    <iframe
      srcDoc={code}
      sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups"
      title="Live Preview"
      className="preview-iframe"
    />
  );
}

export default LivePreview;