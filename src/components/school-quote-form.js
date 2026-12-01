import { html, scss } from 'cuirk'
import { button, grid } from './index.js'

export const schoolQuoteForm = () => html`
	<form class="school-quote-form">
		<label class="school-quote-form__trap">
			Don’t fill this out if you’re human: <input name="occupation" />
		</label>
		${grid({
			children: [
				html`
					<label>
						<span>Organization name<sup></sup></span>
						<input type="text" name="Name" autocomplete="organization" required />
					</label>
				`,
				html`
					<label>
						<span>Contact email<sup></sup></span>
						<input type="email" name="Email Address" autocomplete="email" required />
					</label>
				`,
				html`
					<label>
						<span>Number of books<sup></sup></span>
						<input type="number" name="Number of books" min="1" list="school-book-quantities" required />
						<datalist id="school-book-quantities">
							<option value="25"></option>
							<option value="50"></option>
							<option value="100"></option>
						</datalist>
					</label>
				`,
				html`
					<label>
						<span>Date needed<sup></sup></span>
						<input type="date" name="Date needed" required />
					</label>
				`,
			],
		})}
		<label>
			<span>Interested in a bounce house rental?<sup></sup></span>
			<select name="Interested in a bounce house rental" required>
				<option value="" disabled selected>Select one</option>
				<option>Yes</option>
				<option>No</option>
				<option>Still deciding</option>
			</select>
		</label>
		<p class="school-quote-form__status" role="alert" hidden></p>
		${button({
			children: html`<span class="school-quote-form__button-label">Send Quote Request</span>`,
			type: 'submit',
			shape: 'rounded',
		})}
	</form>
`

schoolQuoteForm.init = () => {
	const form = document.querySelector('.school-quote-form')
	if (form) {
		const status = form.querySelector('.school-quote-form__status')
		const submitButton = form.querySelector('button[type="submit"]')
		const submitLabel = submitButton.querySelector('.school-quote-form__button-label')

		import('/src/api.js').then(({ write }) => {
			form.addEventListener('submit', async (event) => {
				event.preventDefault()
				status.hidden = true
				submitButton.disabled = true
				submitLabel.textContent = 'Sending...'

				const submittedFields = Object.fromEntries(new FormData(form))
				if (submittedFields.occupation) {
					submitButton.disabled = false
					submitLabel.textContent = 'Send Quote Request'
					return
				}

				const message = [
					'Group coloring book quote request',
					`Number of books: ${submittedFields['Number of books']}`,
					`Date needed: ${submittedFields['Date needed']}`,
					`Interested in a bounce house rental: ${submittedFields['Interested in a bounce house rental']}`,
				].join('\n')

				try {
					await write('Contact', {
						Name: submittedFields.Name,
						'Email Address': submittedFields['Email Address'],
						Message: message,
					})
				} catch (error) {
					submitButton.disabled = false
					submitLabel.textContent = 'Send Quote Request'
					status.textContent = 'We couldn’t send your request. Please try again.'
					status.hidden = false
					console.error(error)
				}
			})
		})
	}
}

schoolQuoteForm.style = scss`
	.school-quote-form {
		display: grid;
		gap: 1rem;

		label {
			display: grid;
			gap: 0.5rem;

			&.school-quote-form__trap {
				display: none;
			}

			sup {
				color: #b42318;
				&:before {
					content: '*';
				}
			}

			input,
			select {
				border: 1px solid #9aacc2;
				border-radius: 0.35rem;
				font: inherit;
				min-height: 2.8rem;
				padding: 0.5rem 0.7rem;

				&:focus {
					border-color: var(--c-primary);
					outline: 2px solid var(--c-primary-2);
				}
			}
		}

		button {
			background: #123b93;
			color: white;
			font: inherit;
			font-weight: 700;
			min-height: 3rem;
			width: 100%;

			&:disabled {
				cursor: wait;
				opacity: 0.7;
			}
		}

		.school-quote-form__status {
			color: #8f1d14;
			margin: 0;
		}
	}
`
