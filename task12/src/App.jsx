
function HelloWorld() {
  return (
    <h2>Hello World! Welcome to React.</h2>
  );
}

function App() {
  const name = "Navya Tripathi";
  const age = 19;
  const course = "B.Tech CSE";

  return (
    <div style={{
      textAlign: "center",
      marginTop: "60px",
      fontFamily: "Arial",
      backgroundColor: "#f3e8ff",
      padding: "30px",
      borderRadius: "15px"
    }}>

      <h1 style={{ color: "purple" }}>
        My First React Application
      </h1>

      <HelloWorld />

      <h2>Dynamic JSX Expressions</h2>

      <p>My name is {name}</p>
      <p>My age is {age}</p>
      <p>My course is {course}</p>
      <p>Next year my age will be {age + 1}</p>
      <p>2 + 3 = {2 + 3}</p>

    </div>
  );
}

export default App;