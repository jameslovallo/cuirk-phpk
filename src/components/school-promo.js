import { html, scss } from 'cuirk'

export const schoolPromo = () => html`
	<section class="school-promo" aria-labelledby="school-promo-title">
		<div class="school-promo__copy">
			<p class="school-promo__eyebrow">A fun extra for every kid</p>
			<h2 id="school-promo-title">Coloring Books for Schools &amp; Nonprofits</h2>
			<p>
				Order Bounce House Kings coloring books for classrooms, youth programs,
				and community events, or add a book for each child to your bounce house rental.
			</p>
			<a href="/schools-nonprofits">See School &amp; Nonprofit Packages</a>
		</div>
		<img
			src="/src/images/schools/classroom.png"
			alt="Children coloring bounce house pictures together in a classroom"
			loading="lazy"
		/>
	</section>
`

schoolPromo.style = scss`
	.school-promo {
		align-items: center;
		background: linear-gradient(120deg, #dff3ff, #b9e6ff);
		border-radius: 1rem;
		display: grid;
		gap: 1.5rem;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
		margin: 2rem 0;
		overflow: hidden;
		padding: clamp(1.25rem, 4vw, 2rem);

		h2 {
			color: #102b60;
			font-family: sans-serif;
			font-size: clamp(1.5rem, 4vw, 2rem);
			font-weight: 800;
			line-height: 1.1;
			margin: 0 0 0.75rem;
		}

		p {
			line-height: 1.55;
			margin: 0 0 1rem;
		}

		a {
			background: #123b93;
			border-radius: 0.4rem;
			color: white;
			display: inline-block;
			font-weight: 700;
			padding: 0.75rem 1rem;
			text-decoration: none;

			&:hover,
			&:focus-visible {
				background: #0b2d72;
			}
		}

		.school-promo__eyebrow {
			color: #17488f;
			font-size: 0.82rem;
			font-weight: 800;
			letter-spacing: 0.08em;
			margin-bottom: 0.5rem;
			text-transform: uppercase;
		}

		img {
			border-radius: 0.7rem;
			height: 100%;
			max-height: 19rem;
			object-fit: cover;
			width: 100%;
		}
	}
`
