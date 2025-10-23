let h1 = React.createElement('h1', null, "Hello from react JS");

let parent = document.querySelector ("#parent");

let root = ReactDOM.createRoot(parent)

root.render(h1)
