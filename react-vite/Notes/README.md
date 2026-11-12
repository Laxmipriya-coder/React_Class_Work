install vite 
-->npm create vite@latest
to start 
-->npm run dev
configuration file are eslint.config.js and vite.config.js
-------------------------------------------------------------------
props 
it is an inbuild object in react
props means property
where we can send the data parent component to child component
this is unidirectional means from parent to child we can pass the data but we cant pass from child to parent(one-way-binding)
props data are immutable
because props is an inbuild object object are reference type if we change it will change the entire data.
-----------------------------------------------------------------------
What is re-render??

Children Prop
----------------------------------------------------------------------------
a data between opening and closing component is known as children prop
in jsx all events are syntheticBaseEvent
-----------------------
in react fucntion is a render
old vDom to new vdom is known as diffing algorithm
Diffing Algorithm
state
props
render
Reconciliation
-------------------------------------------


-----------------------------------------------------
Very Very Important.

State
It is component own data
It is an inbuild object in class based object
It is mutable
If state changes re render will happen.
You should not modify or mutate state data directly.
To update the state we use this.setState() metrhod. it is an inbuild method.
-------------------------------------------------
Class Based Componet vs Function Based Componet
It is a statefull Components and It is a Stateless Component
Aftere 16.8 they introduce hooks and state in Function based componet.

-----------------------------------------------------------------------
Hooks
special js function in react
allow us to hook into function based component 
it was introduced in 16.8 version of react
Rules
it should be used in only inside function based componet(fbc)
inside fbc it is in the top of the fbc
all hooks have use prefix.
example
useState(),
useRef(),
useEffect(),
useReducer().

----------------------------------------------------------------------
useState
when we call usestate it will returns a value.
first will be a value and another will be a function
single array with two element
destructuring is here
use set keywords
setCount() is a function we can directly call it  
if i write without any function we use setstste what happen
too many rerenders happen
which accept the initial value 
setstate is a async function
we cant call directly. it will shows multiple rerenders


-----------------------------------------------
Array List items
key prop shoul have unique value
which will have the each and every element track of an element.

--------------------------------------------------------------------------
# Forms Handling in React

We can handle forms in 2 ways in react
1st one is Controlled
react dom
usestate
re-render will happend in each key

2nd One is Uncontrolled
real dom
useRef()
re-render not happend.

------------------------------------
# Controlled
usestate()
control by react dom
then bind eith value attribute
then add onChange event handler

 const [inputuser, setInputuser] = useState('');
    const[inputemail,setInputemail] = useState('');
    const[inputpass,setInputpass] = useState('');
    instead of doing this we will take const[inputUsn,setInput] = useState({usn:'',email:'',pwd:''})

# Uncontrolled
react dom will not control
real dom will control this
useRef() it is a hook
useRef('') return an object with current property
ref is a props
re-render is not happend in uncontrolled


# Conditional Rendering
based on condition ui should update
we cant use if else and switch case in react
we use only && and || and Ternaray Operator

# To do Application
# UseRef
# What is UseEffect()
help to work with side effects,
it is a function but dont return anything
but it accepts 2 arguments
1st argument is one call back function(Effect function) and another arguments is dependency array(it is optional).

<!-- UseEffect Syntax......... -->
# useEffect without depencency array
useEffect(()=>{
    console.log("Hii");
})
<!-- It executes many times -->
# useEffect with empty depencency array
useEffect(()=>{
    console.log("Hii");
},[]);
<!-- It executes only ones  -->
<!-- 
 re-render........
 UseEffect Without Dependency Array...........
 UseEffect with empty Dependency Array.......
 re-render........
 UseEffect Without Dependency Array...........
 re-render........
 UseEffect Without Dependency Array...........
 re-render........
 UseEffect Without Dependency Array...........
 -->
# useEffect with dependency array
useEffect(()=>{
    console.log("Hii");
},[state/props]);
<!-- It executes again and again when the state and props are match with that elements -->
# useEffect with cleanup function
useEffect(()=>{
    return ()=>{
        <!-- cleanup Function -->
    }
},[state/props]);
when the component is removed from the dom

# axios
to help you to use http request


# Life Cycle Phases of React
Mounting ---> when it inserted into the DOM
Updating ---> if rerenders happens updates (if state and props changes)
Unmounting ---> component removed from the dom

# Mounting
constructor()
render()
componentDidMount()  ---> it is similar with useeffect with empty dependency array.

# Updating
shouldComponentUpdate() ---> return a booleanvalue and takes two parameter
render()
componentDidUpdate()

# Unmounting
componentWillUnmount() --> it uses less memory


# Routing
it is a technique where we can navigate one componet to another component
there is no inbuild  routing feature in react js
react-router dom using this we can achieve react routing
two ways to create routing
-->BrowserRouter --- is used to react routing
-->CreateBrowserRouter

1. Routes
- Routes is a container that groups multiple route definitions.
- It checks the current URL and renders the best matching route.
2. Route
- Route defines a single route.
- It specifies which component should display for a particular URL path.

# Nav Link  vs Link
both are same but difference is navlink special work for navbar with class name active

# Nested Routes
to use nested routes in parent we have to use Outlet

# Dynamic Routing
# logic based  navigation 
# useNavigate Hook
    

# Props Driling
to avoid props drilling we use context api(for smaller )
(for bigger we use) Global State Management Libraries--- Redux, Redux Toolkit, Zustard

# Context API
3 steps

# how to create the context
1. Create Context
let  themeContext = createContext();
to create context we use createContext() it return a context object
2. Provide Context
then use 
<themeContext.Provider value ="dark">
<Home/>
</themeContext.provider>
3. Consume Context
let data = useContext(ThemeContext);

# useReducer Hook
alterante of usestate
it accept two arguments
first one is reducer function/callback function this reducer function must return a value
second one is initial state

Global state management library

# Redux
redux is a external library of js
open source js library used to manage and centralize application state

# Redux Tool Kit
# what is the use of immer library

# React.memo it is a function
# useCallback 
it takes two argument first on eis callback function and dependency array
it always return a memoize function

# Endpoint add we take
# POST  add new data
in fetch the second parameter take 3 arguments
method
head
body
it creates it own id in dummy json

# PUT and PATCH update the data
The complete element will be updated in PUT Method
Specific property will update in patch 
if you want to update specific property we use PATCH method

