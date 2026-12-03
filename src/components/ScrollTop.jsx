// Tombol scroll-up 
export default function ScrollTop() {
  return (
    <button
      type="button"
      className="scroll-top"
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 6l9 13H3z" />
      </svg>
    </button>
  );
}
