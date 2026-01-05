// App.jsx - DAY 22 COMPLETE: 13 Tasks + 4 Mini Projects
import React from "react";
import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import { Provider, useSelector, useDispatch } from "react-redux";

/*
TASK 1: Introduction to Actions and Reducers
*/
const Day22Intro = () => (
  <div>
    <h1>Day 22 - Redux Tasks 1-13 + 4 Mini Projects</h1>
    <h2>TASK 1: Actions and Reducers</h2>
    <p><strong>Actions:</strong> Plain objects with 'type' describing what happened</p>
    <p><strong>Reducers:</strong> Pure functions that take state + action → new state</p>
  </div>
);

// TASK 2: Basic Action Creation - INCREMENT
const INCREMENT = "INCREMENT";
const basicIncrementAction = { type: INCREMENT };

// TASK 3: Action with Payload
const ADD_USER = "ADD_USER";
const addUserAction = { 
  type: ADD_USER, 
  payload: { id: 1, name: "John", email: "john@example.com" } 
};

// TASK 4: Multiple Actions
const DECREMENT = "DECREMENT";
const RESET = "RESET";

// TASK 5: Action Creators
const incrementCreator = () => ({ type: INCREMENT });
const decrementCreator = () => ({ type: DECREMENT });
const resetCreator = () => ({ type: RESET });
const addUserCreator = (user) => ({ type: ADD_USER, payload: user });

// TASK 6-12: Reducers
const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {  // TASK 8: Switch statement
    case INCREMENT:
      return { ...state, count: state.count + 1 };  // TASK 12: Immutable
    case DECREMENT:
      return { ...state, count: state.count - 1 };
    case RESET:
      return { ...state, count: 0 };
    default:  // TASK 9: Unchanged state
      return state;
  }
};

const userReducer = (state = { users: [] }, action) => {
  switch (action.type) {
    case ADD_USER:  // TASK 11: Payload handling
      return {
        ...state,
        users: [...state.users, action.payload]
      };
    default:
      return state;
  }
};

// TASK 10: combineReducers
const rootReducer = combineReducers({
  counter: counterReducer,
  users: userReducer
  // More reducers for mini projects below...
});

// Mini Project Reducers
const cartReducer = (state = { items: [], total: 0 }, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      const newItem = action.payload;
      const exists = state.items.find(item => item.id === newItem.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === newItem.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
          total: state.total + newItem.price
        };
      }
      return {
        ...state,
        items: [...state.items, newItem],
        total: state.total + newItem.price
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
        total: state.total - (state.items.find(item => item.id === action.payload)?.price || 0)
      };
    default:
      return state;
  }
};

const notesReducer = (state = { notes: [] }, action) => {
  switch (action.type) {
    case "ADD_NOTE":
      return {
        ...state,
        notes: [...state.notes, { id: Date.now(), text: action.payload }]
      };
    case "DELETE_NOTE":
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload)
      };
    default:
      return state;
  }
};

const usersRegReducer = (state = { registeredUsers: [] }, action) => {
  switch (action.type) {
    case "REGISTER_USER":
      return {
        ...state,
        registeredUsers: [...state.registeredUsers, action.payload]
      };
    case "REMOVE_USER":
      return {
        ...state,
        registeredUsers: state.registeredUsers.filter(user => user.id !== action.payload)
      };
    default:
      return state;
  }
};

const likesReducer = (state = { posts: [
  { id: 1, likes: 0, dislikes: 0 },
  { id: 2, likes: 0, dislikes: 0 }
] }, action) => {
  switch (action.type) {
    case "LIKE_POST":
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === action.payload
            ? { ...post, likes: post.likes + 1 }
            : post
        )
      };
    case "DISLIKE_POST":
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === action.payload
            ? { ...post, dislikes: post.dislikes + 1 }
            : post
        )
      };
    default:
      return state;
  }
};

// Complete combineReducers
const fullRootReducer = combineReducers({
  counter: counterReducer,
  users: userReducer,
  cart: cartReducer,
  notes: notesReducer,
  registeredUsers: usersRegReducer,
  likes: likesReducer
});

// TASK 12: Middleware
const logger = store => next => action => {
  console.log("Day 22 - Action:", action);
  return next(action);
};

// TASK 3+11: Store + DevTools
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(fullRootReducer, composeEnhancers(applyMiddleware(logger)));

// TASKS 6-8,13: Demo Components
const TasksDemo = () => {
  const count = useSelector(state => state.counter.count);
  const users = useSelector(state => state.users.users);
  const dispatch = useDispatch();
  const [userName, setUserName] = React.useState("");

  return (
    <div style={{ margin: "20px 0", padding: "20px", border: "2px solid #28a745" }}>
      <h2>TASKS 1-13</h2>
      
      <div>
        <h3>Counter (Tasks 2-12)</h3>
        <p>Count: <strong>{count}</strong></p>
        <button onClick={() => dispatch(incrementCreator())}>+</button>
        <button onClick={() => dispatch(decrementCreator())}>-</button>
        <button onClick={() => dispatch(resetCreator())}>Reset</button>
      </div>
      
      <div style={{ marginTop: "20px" }}>
        <h3>User Management (Tasks 3,11)</h3>
        <input 
          value={userName} 
          onChange={e => setUserName(e.target.value)} 
          placeholder="User name"
        />
        <button onClick={() => {
          dispatch(addUserCreator({ id: Date.now(), name: userName }));
          setUserName("");
        }}>Add User</button>
        <ul>
          {users.slice(-3).map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// 4 MINI PROJECTS
const MiniProject1 = () => (
  <div style={{ margin: "20px 0", padding: "20px", background: "#d1ecf1" }}>
    <h3>🛒 Mini Project 1: Shopping Cart</h3>
    <ShoppingCart />
  </div>
);

const ShoppingCart = () => {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();
  
  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 }
  ];
  
  return (
    <div>
      <p>Total Items: {cart.items.length} | Total: ${cart.total.toFixed(2)}</p>
      <div>
        {products.map(product => (
          <button key={product.id} onClick={() => 
            dispatch({ type: "ADD_TO_CART", payload: product })
          }>
            Add {product.name} (${product.price})
          </button>
        ))}
        {cart.items.map(item => (
          <div key={item.id}>
            {item.name} x{item.quantity || 1} - ${item.price}
            <button onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const MiniProject2 = () => (
  <div style={{ margin: "20px 0", padding: "20px", background: "#f8d7da" }}>
    <h3>Mini Project 2: Simple Note App</h3>
    <NoteApp />
  </div>
);

const NoteApp = () => {
  const notes = useSelector(state => state.notes.notes);
  const dispatch = useDispatch();
  const [noteText, setNoteText] = React.useState("");

  return (
    <div>
      <input 
        value={noteText} 
        onChange={e => setNoteText(e.target.value)} 
        placeholder="Write a note"
      />
      <button onClick={() => {
        dispatch({ type: "ADD_NOTE", payload: noteText });
        setNoteText("");
      }}>Add Note</button>
      <ul>
        {notes.slice(-5).map(note => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => dispatch({ type: "DELETE_NOTE", payload: note.id })}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const MiniProject3 = () => (
  <div style={{ margin: "20px 0", padding: "20px", background: "#d4edda" }}>
    <h3>👤 Mini Project 3: User Registration</h3>
    <UserRegistration />
  </div>
);

const UserRegistration = () => {
  const users = useSelector(state => state.registeredUsers.registeredUsers);
  const dispatch = useDispatch();
  const [userData, setUserData] = React.useState({ name: "", email: "" });

  return (
    <div>
      <input 
        placeholder="Name" 
        value={userData.name}
        onChange={e => setUserData({...userData, name: e.target.value})}
      />
      <input 
        placeholder="Email" 
        value={userData.email}
        onChange={e => setUserData({...userData, email: e.target.value})}
      />
      <button onClick={() => {
        dispatch({ type: "REGISTER_USER", payload: { 
          id: Date.now(), 
          ...userData 
        } });
        setUserData({ name: "", email: "" });
      }}>Register</button>
      <ul>
        {users.slice(-3).map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
            <button onClick={() => dispatch({ type: "REMOVE_USER", payload: user.id })}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const MiniProject4 = () => (
  <div style={{ margin: "20px 0", padding: "20px", background: "#fff3cd" }}>
    <h3>👍 Mini Project 4: Like/Dislike System</h3>
    <LikeDislike />
  </div>
);

const LikeDislike = () => {
  const posts = useSelector(state => state.likes.posts);
  const dispatch = useDispatch();

  return (
    <div>
      {posts.map(post => (
        <div key={post.id} style={{ 
          padding: "15px", 
          margin: "10px 0", 
          border: "1px solid #ddd", 
          borderRadius: "5px"
        }}>
          <h4>Post {post.id}</h4>
          <p>Likes: {post.likes} | Dislikes: {post.dislikes}</p>
          <button onClick={() => dispatch({ type: "LIKE_POST", payload: post.id })}>
            👍 Like
          </button>
          <button onClick={() => dispatch({ type: "DISLIKE_POST", payload: post.id })}>
            👎 Dislike
          </button>
        </div>
      ))}
    </div>
  );
};

const AppContent = () => (
  <div style={{ fontFamily: "Arial", maxWidth: "1000px", margin: "0 auto" }}>
    <Day22Intro />
    <TasksDemo />
    
    <h2 style={{ color: "#dc3545", margin: "40px 0 20px 0" }}>4 Mini Projects</h2>
    <MiniProject1 />
    <MiniProject2 />
    <MiniProject3 />
    <MiniProject4 />
  </div>
);

const App = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;
