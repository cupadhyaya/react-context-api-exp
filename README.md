# context-api-exp

A simple React + Vite project that demonstrates how the Context API is used to share data between components without prop drilling.

## What this application does

The app renders two components:

- Home
- About

Both components read the same value from a shared context and display it on the screen. In this example, the shared value is the string "appu".

When you run the app, you will see output similar to:

- Home appu
- About appu

This is a minimal example of global-like state sharing inside a React application.

## Why this project exists

This project is meant to help explain:

- what the Context API is
- why it is useful
- how values can be provided to many components at once
- how components can consume shared values without prop drilling

Instead of passing the same data from parent to child to grandchild manually, the app places the value in a Context Provider and lets any component inside that provider access it.

## Main idea behind the code

The app uses three main pieces:

1. A context object created with createContext()
2. A Provider that supplies the shared value
3. Consumer components that read the value using useContext()

## Project structure

- src/App.jsx - the main app component and the place where the context provider is wrapped around the UI
- src/UserContext.jsx - creates and exports the context object
- src/Home.jsx - a component that uses the shared context value
- src/About.jsx - another component that uses the same shared context value
- src/main.jsx - React entry point that mounts the app

## How the code works

### 1. Creating the context

In src/UserContext.jsx, the app creates a context object:

```jsx
import { createContext } from "react";

const UserContext = createContext();

export default UserContext;
```

This creates a channel through which data can be shared between components.

### 2. Providing the shared value

In src/App.jsx, the app wraps the Home and About components with a Provider:

```jsx
<UserContext.Provider value="appu">
  <Home />
  <About />
</UserContext.Provider>
```

This means any component inside the Provider can access the value "appu".

### 3. Consuming the context

Both Home and About use the shared value through useContext:

```jsx
const user = useContext(UserContext);
```

That line allows each component to read the current context value without receiving it as a prop.

## Why this is useful

The Context API is helpful when:

- several components need the same data
- passing props down multiple levels becomes messy
- you want a cleaner way to share data such as theme, language, authentication, or user information

In larger applications, Context is often used for things like:

- logged-in user data
- application themes
- language selection
- settings preferences

## Technologies used

- React
- Vite
- JavaScript (JSX)

## Getting started

### 1. Create a Vite React app

If you want to build this project from scratch, you can create it with:

```bash
npm create vite@latest context-api-exp --template react
cd context-api-exp
npm install
```

### 2. Create the context file

Create a file named src/UserContext.jsx:

```jsx
import { createContext } from "react";

const UserContext = createContext();

export default UserContext;
```

### 3. Create components

Create src/Home.jsx:

```jsx
import React, { useContext } from "react";
import UserContext from "./UserContext";

function Home() {
  const user = useContext(UserContext);
  return <div>Home {user}</div>;
}

export default Home;
```

Create src/About.jsx:

```jsx
import React, { useContext } from "react";
import UserContext from "./UserContext";

function About() {
  const user = useContext(UserContext);
  return <div>About {user}</div>;
}

export default About;
```

### 4. Wrap the app with Provider

Update src/App.jsx:

```jsx
import UserContext from "./UserContext";
import Home from "./Home";
import About from "./About";

function App() {
  return (
    <UserContext.Provider value="appu">
      <Home />
      <About />
    </UserContext.Provider>
  );
}

export default App;
```

### 5. Run the app

Start the development server:

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build for production

```bash
npm run build
```

## Learning points from this example

- Context is created once and shared across components.
- A Provider makes values available to child components.
- useContext lets a component read the current context value.
- This avoids prop drilling for values used in many places.

## Summary

This app is a very small but important example of React Context. It demonstrates the basic pattern of creating context, providing a value, and consuming it in multiple components. Even though the example is simple, the pattern is one of the foundations of modern React application state sharing.
