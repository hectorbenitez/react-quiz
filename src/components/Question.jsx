import React, { useMemo, useState } from 'react'
import _ from 'lodash'
import Swal from 'sweetalert2'

function Question ({ question, nextQuestion }) {
  // Shuffle once per question so re-renders (image load, Show Tip) don't reorder the buttons
  const options = useMemo(
    () => _.shuffle([question.answer, question.fail1, question.fail2]),
    [question]
  )
  const [showTip, setShowTip] = useState(false)
  const imageSrc = '/images/' + question.file
  // src of the last image that finished loading; anything else is still loading
  const [loadedSrc, setLoadedSrc] = useState(null)
  const imageLoading = loadedSrc !== imageSrc

  async function handleAnswer (option) {
    if (option === question.answer) {
      await Swal.fire({
        title: 'Right!',
        text: 'Yes it is',
        icon: 'success',
        confirmButtonText: 'Cool'
      })

      setShowTip(false)
      nextQuestion()
    } else {
      Swal.fire({
        title: 'Error!',
        text: 'Wrong',
        icon: 'error',
        confirmButtonText: ':('
      })
    }
  }

  function handleShowTip() {
    setShowTip(true)
  }

  return (
    <div className='row'>
      <div className='col-6 question-image-wrapper'>
        {imageLoading && (
          <div className='d-flex justify-content-center align-items-center py-5'>
            <div className='spinner-border' role='status'>
              <span className='sr-only'>Loading...</span>
            </div>
          </div>
        )}
        <img
          key={imageSrc}
          src={imageSrc}
          alt=''
          className={imageLoading ? 'img-fluid d-none' : 'img-fluid'}
          onLoad={() => setLoadedSrc(imageSrc)}
          onError={() => setLoadedSrc(imageSrc)}
        />
      </div>
      <div className='col-6'>
        {options.map(option => (
          <p>
            <button
              onClick={() => handleAnswer(option)}
              className='btn btn-orange btn-secondary btn-block rounded'
            >
              {option}
            </button>
          </p>
        ))}
        { showTip ? <div class='alert alert-secondary' role='alert'>
          Tip: { question.clue }
        </div> : <div class='alert alert-secondary' role='alert' onClick={handleShowTip}>Show Tip...</div>}
      </div>
    </div>
  )
}

export default Question
