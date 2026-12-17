import React, { Component } from 'react'

import Card from '../util/Card/Card'
import { parseMarkdownSections } from '../util/parseMarkdownSections'
import './Teaching.css'

class Teaching extends Component {

	constructor() {
		super()

		this.state = {
			teaching: []
		}

		this.fetchTeaching = this.fetchTeaching.bind(this)
	}

	componentDidMount() {
		this.fetchTeaching()
	}

	async fetchTeaching() {
		const response = await fetch(`${process.env.PUBLIC_URL}/content/teaching.md`)
		const markdown = await response.text()
		this.setState({ teaching: parseMarkdownSections(markdown) })
	}

	render() {
		const teachingCards = this.state.teaching.map(t => {
			return (
				<Card
					key={t.title}
					title={t.title}
					text={t.description}>
				</Card>
			)
		})

		return (
			<div className='main'>
				<div className='teaching row justify-content-center '>
					<div className='content d-flex flex-column justify-content-center col-lg-6'>
						{teachingCards}
					</div>
				</div>
			</div>
		)
	}
}

export default Teaching