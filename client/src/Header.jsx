import bookIcon from "./assets/journal-bookmark.svg"
import CategoryPage from "./Category-page";
import "./Header.css";

function Header(props) {
  const bColor = {
    backgroundColor: !props.color ? "#bf5a07ff" : props.color
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={bColor}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="24"
            fill="currentColor"
            className="d-inline-block align-text-top"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M6 8V1h1v6.117L8.743 6.07a.5.5 0 0 1 .514 0L11 7.117V1h1v7a.5.5 0 0 1-.757.429L9 7.083 6.757 8.43A.5.5 0 0 1 6 8"
            />
            <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2" />
            <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z" />
          </svg>
          {!props.title ? "Bootstrap" : props.title}
        </a>

        <button
          className="navbar-toggler ms-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo02"
          aria-controls="navbarTogglerDemo02"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
         <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link" href="/">Notes</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/create/category">Create a category</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/create/note">Create a note</a>
        </li>

        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="navbarDropdownMenuLink"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Note's categories
          </a>
          <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdownMenuLink">
            {Array.isArray(props.items) ? categoriesList(props.items) : null}
          </ul>
        </li>
      </ul>
    </div>
        
      </div>
    </nav>
  );
}



function categoriesList(items) {
  if (!Array.isArray(items)) return null;

  return items.map((category) => (
    <li key={category.id}>
      <a className="dropdown-item" href={`/category/${category.slug}`}>
        {category.name}
      </a>
    </li>
  ));
}

export default Header;