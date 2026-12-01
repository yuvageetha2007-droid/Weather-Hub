import "./Loader.css";

function Loader() {
  return (
    <div className="loader">
      <div className="loader__sun">
        <div className="loader__cloud" />
      </div>
      <p>Fetching the latest weather…</p>
    </div>
  );
}

export default Loader;
