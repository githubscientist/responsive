import './App.css';

const App = () => {
  return (
    <div className="container">
      <nav className="header">
        <span className="material-symbols-outlined" id='navIcon'>
          menu
        </span>
        <div className='imgContainer'>
          <img
            src="logo.webp"
            alt="logo"
            width={"164px"}
          />
        </div>
        <ul className="navList">
          <li>
            <a href="#">
              LIVE Classes
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li>
            <a href="#">
              Courses
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li>
            <a href="#">
              Practice
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li>
            <a href="#">
              Resources
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li>
            <a href="#">
              Our Products
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default App;