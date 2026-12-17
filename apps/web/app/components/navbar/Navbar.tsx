import './navbar.css';

export default function Navbar() {
	return (
		<nav className='nav-container'>
			<a href="/" className="logo">
				<img 
					src="logo.png" 
					alt="Logo"
					width={200}
				/>
			</a>

			<ul className="nav-list">
				<li className="nav-item"><a className='nav-link' href="">Sign up</a></li>
				<li className="nav-item"><a className='nav-link' href="">Sign in</a></li>
				<li className="nav-item"><a className='nav-link' href="">API</a></li>
			</ul>
		</nav>
	);
}

