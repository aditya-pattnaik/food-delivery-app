const root = ReactDOM.createRoot(document.getElementById("root"));

const heading = React.createElement(
    "h1",
    { id: "heading", key: "h1" },
    "Namaste React!"
);

const parent = React.createElement(
    "div",
    { id: "parent" , key: "parent"},
    React.createElement(
        "div",
        { id: "child" , key: "child"},
        [
            React.createElement("h1", { key: "h1" }, "I am h1 tag"),
            React.createElement("h2", { key: "h2" }, "I am h2 tag"),
        ]
    )
);

console.log(parent);
root.render(parent);