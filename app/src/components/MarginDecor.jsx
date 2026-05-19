export default function MarginDecor() {
  return (
    <>
      {/* corner crop marks — print registration, frames the page */}
      <span className="crop tl"></span>
      <span className="crop tr"></span>
      <span className="crop bl"></span>
      <span className="crop br"></span>
    </>
  );
}
