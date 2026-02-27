import './App.css';

const App = () => {
  return (
    <div className='mt-4 mx-4'>
      <nav className='flex flex-row gap-4 justify-start items-center'>
        <div className='md:hidden'>
          <span className="material-symbols-outlined">
            menu
          </span>
        </div>
        <div>
          <img
            src="logo.webp"
            alt="logo"
            width={"164px"}
          />
        </div>
        <ul className='list-none flex flex-row gap-4 justify-center items-center hidden md:flex'>
          <li className="hover:border hover:bg-green-500 p-2 flex justify-center items-center border-white hover:p-2 group">
            <a href="#">
              LIVE Classes
            </a>
            <span className='inline-block transition-transform hover:rotate-y-180 duration-300 ease-in-out'>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li className="hover:border hover:bg-green-500 p-2 flex justify-center items-center border-white hover:p-2">
            <a href="#">
              Courses
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li className="hover:border hover:bg-green-500 p-2 flex justify-center items-center border-white hover:p-2">
            <a href="#">
              Practice
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li className="hover:border hover:bg-green-500 p-2 flex justify-center items-center border-white hover:p-2">
            <a href="#">
              Resources
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>

          <li className="hover:border hover:bg-green-500 p-2 flex justify-center items-center border-white hover:p-2">
            <a href="#">
              Our Products
            </a>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down stroke-3 group-hover:-rotate-180 transition-transform duration-500 ease-in-out w-4 h-4" q:key="DH_1"><path d="m6 9 6 6 6-6" key="qrunsl" q:key="DH_0"></path></svg>
            </span>
          </li>
        </ul>
      </nav >
    </div >
  )
}

export default App;