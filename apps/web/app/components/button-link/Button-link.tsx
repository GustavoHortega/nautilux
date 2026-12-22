import Link from "next/link";
import './button-link.css';

type ButtonLinkProps = {
	variant: 'primary' | 'secondary';
	children: React.ReactNode;
	href: String;
}

export default function ButtonLink ({variant, children, href}: ButtonLinkProps) {
	return (
		<Link href={href} className={`btn-link btn-link-${variant}`}>
			{children}
		</Link>
	);
};