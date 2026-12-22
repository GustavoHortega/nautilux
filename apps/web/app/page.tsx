import ButtonLink from "./components/button-link/Button-link";
import Button from "./components/button-link/Button-link";
import Navbar from "./components/navbar/Navbar";

import "./home.css";

export default function Home() {
	return (
		<div>
			<Navbar />

			<main>
				<section className="hero-container">
					<div className="hero-content">
						<img className="hero-image" src="lighthouse.png" alt="Lighthouse" width={300} />
					</div>

					<div className="hero-content">
						<h1 className="hero-title">Welcome to Nautilux</h1>
						<p className="hero-subtitle">Your journey starts here.</p>
						<p className="hero-text">
							Nautilux is a platform that connects developers with real-time insights into services and technologies, providing a simple and centralized way to monitor what matters in their ecosystem.
						</p>
					</div>

					<div className="hero-btn-container">
						<ButtonLink variant="primary" href="/signin">Explore Nautilux</ButtonLink>
						<ButtonLink variant="secondary" href="/about">Learn More</ButtonLink>
					</div>

				</section>
			</main>
		</div>
	);
}