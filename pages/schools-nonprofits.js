import { md } from 'cuirk'
import { schoolQuoteForm } from '../src/components/index.js'

export const meta = {
	title: 'Coloring Books for Schools & Nonprofits',
	description:
		'Order Bounce House Kings coloring books in bulk for classrooms, youth programs, community events, or add books to your bounce house rental.',
}

export const body = md`
<section class="school-hero" aria-labelledby="school-title">
	<div class="school-hero__copy">
		<p class="school-eyebrow">A little more fun for every event</p>
		<h1 id="school-title">Coloring Books for Schools &amp; Nonprofits</h1>
		<p>
			Order books in bulk for your program or add a book for each child to your
			bounce house rental.
		</p>
		<div class="school-actions">
			<a class="school-button school-button--primary" href="#group-quote">Request a Group Quote</a>
			<a class="school-button school-button--secondary" href="#sample-pages">View Sample Pages</a>
		</div>
	</div>
	<img
		class="school-hero__book"
		src="/src/images/schools/coloring-book-cover.png"
		alt="Bounce House Kings coloring book cover"
	/>
</section>

<section class="school-offers" aria-label="Ways to order">
	<article>
		<h2>Bulk Coloring Book Orders</h2>
		<p>For classrooms, camps, after-school activities, and community giveaways.</p>
	</article>
	<article>
		<h2>Bounce House + Coloring Books</h2>
		<p>For field days, school carnivals, family nights, and nonprofit events.</p>
	</article>
</section>

<section class="school-classroom" aria-labelledby="school-classroom-title">
	<img
		src="/src/images/schools/classroom.png"
		alt="Children coloring bounce house pictures together in a classroom"
		loading="lazy"
	/>
	<div>
		<h2 id="school-classroom-title">A little creativity goes a long way</h2>
		<p>
			Give kids something fun to color at your school, youth program, or community event.
		</p>
	</div>
</section>

<section class="school-samples" id="sample-pages" aria-labelledby="sample-pages-title">
	<h2 id="sample-pages-title">Preview the Coloring Book</h2>
	<p>Take a peek at the kinds of fun kids can color in.</p>
	<div class="school-samples__grid">
		<figure>
			<img src="/src/images/schools/bounce-house-page.png" alt="Sample coloring page showing kids playing at a bounce house" loading="lazy" />
			<figcaption>Bounce house fun</figcaption>
		</figure>
		<figure>
			<img src="/src/images/schools/field-day-page.png" alt="Sample coloring page showing kids coloring at a field day" loading="lazy" />
			<figcaption>Field day creativity</figcaption>
		</figure>
	</div>
</section>

<section class="school-quote" id="group-quote" aria-labelledby="group-quote-title">
	<div class="school-quote__intro">
		<p class="school-eyebrow">Let's plan something memorable</p>
		<h2 id="group-quote-title">Request a Group Quote</h2>
		<p>
			Tell us a little about your group and when you need the books. We’ll follow
			up with options for your event.
		</p>
		<p class="school-quantities"><strong>Suggested quantities:</strong> 25, 50, or 100 books. Custom quantities welcome.</p>
	</div>
	${schoolQuoteForm()}
</section>

<style>
	main {
		max-width: 1000px;
	}

	.school-hero {
		align-items: center;
		background: linear-gradient(120deg, #ddf3ff 0%, #b9e6ff 100%);
		border-radius: 1.25rem;
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		overflow: hidden;
		padding: clamp(1.25rem, 5vw, 3rem);
	}

	.school-hero__copy {
		max-width: 34rem;
	}

	.school-eyebrow {
		color: #17488f;
		font-size: 0.82rem;
		font-weight: 800;
		letter-spacing: 0.08em;
		margin: 0 0 0.5rem;
		text-transform: uppercase;
	}

	.school-hero h1 {
		color: #102b60;
		font-family: sans-serif;
		font-size: clamp(2.15rem, 6vw, 3.6rem);
		font-weight: 800;
		line-height: 1.02;
		margin: 0;
	}

	.school-hero__copy > p:not(.school-eyebrow) {
		font-size: 1.1rem;
		line-height: 1.5;
		margin: 1rem 0 1.25rem;
	}

	.school-hero__book {
		filter: drop-shadow(0 1rem 0.8rem #17336b33);
		justify-self: center;
		max-height: 24rem;
		max-width: 100%;
		object-fit: contain;
		transform: rotate(2deg);
		width: 19rem;
	}

	.school-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.school-button {
		border: 2px solid #123b93;
		border-radius: 0.4rem;
		display: inline-block;
		font-weight: 700;
		padding: 0.7rem 0.9rem;
		text-align: center;
		text-decoration: none;
	}

	.school-button--primary {
		background: #123b93;
		color: #fff;
	}

	.school-button--secondary {
		background: #fff;
		color: #123b93;
	}

	.school-button:hover,
	.school-button:focus-visible {
		box-shadow: 0 0 0 3px #123b9333;
	}

	.school-offers {
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
		margin: 1.5rem 0 3rem;
	}

	.school-offers article {
		border: 2px solid #4168af;
		border-radius: 0.65rem;
		padding: 1.25rem;
		text-align: center;
	}

	.school-offers h2 {
		color: #102b60;
		font-family: sans-serif;
		font-size: 1.25rem;
		font-weight: 800;
		line-height: 1.2;
		margin: 0 0 0.5rem;
	}

	.school-offers p {
		line-height: 1.5;
		margin: 0;
	}

	.school-classroom {
		align-items: center;
		background: #e7f5ff;
		border-radius: 1rem;
		display: grid;
		gap: 1.5rem;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
		margin: -1rem 0 3rem;
		overflow: hidden;
		padding: 1rem;
	}

	.school-classroom img {
		border-radius: 0.6rem;
		display: block;
		max-height: 24rem;
		object-fit: cover;
		width: 100%;
	}

	.school-classroom h2 {
		color: #102b60;
		font-family: sans-serif;
		font-size: clamp(1.5rem, 3vw, 2rem);
		font-weight: 800;
		line-height: 1.15;
		margin: 0;
	}

	.school-classroom p {
		line-height: 1.55;
		margin-bottom: 0;
	}

	.school-samples {
		margin: 0 auto 3rem;
		max-width: 54rem;
		text-align: center;
	}

	.school-samples h2,
	.school-quote h2 {
		color: #102b60;
		font-family: sans-serif;
		font-size: clamp(1.7rem, 4vw, 2.2rem);
		font-weight: 800;
		line-height: 1.15;
		margin: 0 0 0.5rem;
	}

	.school-samples > p {
		margin: 0 0 1.25rem;
	}

	.school-samples__grid {
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
	}

	.school-samples figure {
		background: #fff;
		border: 1px solid #c9d2dc;
		border-radius: 0.5rem;
		margin: 0;
		padding: 0.75rem;
	}

	.school-samples img {
		display: block;
		width: 100%;
	}

	.school-samples figcaption {
		color: #34445c;
		font-weight: 700;
		padding-top: 0.6rem;
	}

	.school-quote {
		background: linear-gradient(120deg, #ddf3ff 0%, #b9e6ff 100%);
		border-radius: 1.25rem;
		display: grid;
		gap: 1.5rem;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		padding: clamp(1.25rem, 5vw, 2.5rem);
		scroll-margin-top: 5rem;
	}

	.school-quote__intro p {
		line-height: 1.55;
	}

	.school-quantities {
		background: #ffffffa6;
		border-radius: 0.5rem;
		padding: 0.75rem;
	}

	@media (max-width: 35rem) {
		.school-actions {
			display: grid;
		}
	}
</style>
`
