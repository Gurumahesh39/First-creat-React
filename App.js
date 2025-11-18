const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "Child" }, [
    React.createElement("h2", { id: "heading" }, "Hello world"),
    React.createElement("h2", { id: "heading" }, "Hello world"),
  ]),
  React.createElement("div", { id: "Child1" }, [
    React.createElement("h2", { id: "heading" }, " I am an h2 tag"),
    React.createElement("h3", { id: "heading" }, "I am an h3 tag"),
  ])
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
