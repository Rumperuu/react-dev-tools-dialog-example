import { useRef } from "react";
import "./App.css";

function App() {
  const dialogRef = useRef(null);

  console.log(dialogRef);
  return (
    <div className="App">
      <div
        style={{
          justifyContent: "center",
          flexDirection: "column",
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          style={{ fontSize: "40px", marginBlockStart: "40px" }}
          onClick={() => dialogRef.current?.showModal()}
        >
          showModal()
        </button>

        <button
          style={{ fontSize: "40px", marginBlockStart: "40px" }}
          onClick={() => dialogRef.current?.show()}
        >
          show()
        </button>
      </div>

      <dialog ref={dialogRef}>
        <p>Foo</p>
        <button onClick={() => dialogRef.current.close()}>Close</button>
      </dialog>
    </div>
  );
}

export default App;
