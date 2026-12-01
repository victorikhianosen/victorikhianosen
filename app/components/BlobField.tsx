export default function BlobField() {
  return (
    <div className="blob-field" aria-hidden="true">
      <span
        className="blob cyan a"
        style={{ width: 420, height: 420, top: "-10%", left: "5%" }}
      />
      <span
        className="blob violet b"
        style={{ width: 360, height: 360, top: "30%", right: "0%" }}
      />
    </div>
  );
}
