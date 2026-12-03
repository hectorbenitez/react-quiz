import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import _ from 'lodash'
import Question from './Question'

const question = {
  answer: 'The Rolling Stones',
  file: 'question1.jpg',
  fail1: 'The Beatles',
  fail2: 'Queen',
  clue: '...'
}

const nextQuestion = {
  answer: 'Turaco',
  file: 'question3.png',
  fail1: 'Ave del paraíso',
  fail2: 'Cicinnurus regius',
  clue: '...'
}

function getImage (container) {
  return container.querySelector('img')
}

function buttonLabels (getAllByRole) {
  return getAllByRole('button').map(button => button.textContent)
}

test('shows a loading indicator until the question image has loaded', () => {
  const { container, getByRole, queryByRole } = render(
    <Question question={question} nextQuestion={() => {}} />
  )

  expect(getByRole('status')).toHaveTextContent('Loading...')
  expect(getImage(container)).toHaveClass('d-none')

  fireEvent.load(getImage(container))

  expect(queryByRole('status')).toBeNull()
  expect(getImage(container)).not.toHaveClass('d-none')
})

test('stops the loading indicator when the image fails to load', () => {
  const { container, queryByRole } = render(
    <Question question={question} nextQuestion={() => {}} />
  )

  fireEvent.error(getImage(container))

  expect(queryByRole('status')).toBeNull()
})

test('shows the loading indicator again for the next question image', () => {
  const { container, rerender, getByRole } = render(
    <Question question={question} nextQuestion={() => {}} />
  )
  fireEvent.load(getImage(container))

  rerender(<Question question={nextQuestion} nextQuestion={() => {}} />)

  expect(getByRole('status')).toBeInTheDocument()
  expect(getImage(container)).toHaveAttribute('src', '/images/question3.png')
  expect(getImage(container)).toHaveClass('d-none')
})

test('keeps the answer order when the image loads or the tip is shown', () => {
  const shuffle = jest.spyOn(_, 'shuffle')
  const { container, getAllByRole, getByText } = render(
    <Question question={question} nextQuestion={() => {}} />
  )
  const order = buttonLabels(getAllByRole)

  fireEvent.load(getImage(container))
  expect(buttonLabels(getAllByRole)).toEqual(order)
  fireEvent.click(getByText('Show Tip...'))
  expect(buttonLabels(getAllByRole)).toEqual(order)
  expect(shuffle).toHaveBeenCalledTimes(1)

  shuffle.mockRestore()
})
