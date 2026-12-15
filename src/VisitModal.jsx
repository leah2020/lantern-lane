import { useId, useRef, useState } from 'react';
import cats from './cats.js';
import './VisitModal.css';

const zipRE = /^[0-9]{5}$/;

const EMPTY_VALUES = { catName: cats[0].name, name: '', zip: '' };
// No error on a field the user hasn't typed in yet
const UNTOUCHED = { name: false, zip: false };

function VisitModal({ onSend }) {
  const id = useId();
  const dialogRef = useRef();
  const [values, setValues] = useState(EMPTY_VALUES);
  const [touched, setTouched] = useState(UNTOUCHED);
  // Fields are only marked invalid after a submit attempt
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const nameError = values.name.trim() ? '' : 'Enter your name.';
  const zipError = zipRE.test(values.zip.trim()) ? '' : 'Enter a ZIP code of exactly 5 digits, like 12345.';
  const showNameError = touched.name && nameError !== '';
  const showZipError = touched.zip && zipError !== '';
  const nameIsInvalid = submitAttempted && nameError !== '';
  const zipIsInvalid = submitAttempted && zipError !== '';

  // Always open with an empty form
  function openModal() {
    setValues(EMPTY_VALUES);
    setTouched(UNTOUCHED);
    setSubmitAttempted(false);
    dialogRef.current.showModal();
  }

  function updateField(e) {
    const { name, value } = e.target;
    setValues(current => ({ ...current, [name]: value }));
    setTouched(current => ({ ...current, [name]: true }));
  }

  function handleSubmit(e) {
    // Always, or the page reloads and the state is lost
    e.preventDefault();
    setTouched({ name: true, zip: true });
    setSubmitAttempted(true);
    if (!nameError && !zipError) {
      onSend({ catName: values.catName, name: values.name.trim(), zip: values.zip.trim() });
      dialogRef.current.close();
    }
  }

  return (
    <>
      <button className="cta" type="button" onClick={openModal}>
        Plan a visit
      </button>
      <dialog className="visit-modal" ref={dialogRef}>
        <h2 className="visit-modal__title">Plan a visit</h2>
        <form
          className="visit-modal__form"
          action="/visit-requests"
          method="post"
          noValidate={true}
          onSubmit={handleSubmit}
        >
          <fieldset className="visit-modal__cats">
            <legend className="visit-modal__legend">Which cat would you like to meet?</legend>
            {cats.map(cat => (
              <div className="visit-modal__cat" key={cat.name}>
                <input
                  className="visit-modal__radio"
                  id={`${id}-cat-${cat.name}`}
                  name="catName"
                  type="radio"
                  value={cat.name}
                  checked={values.catName === cat.name}
                  onChange={updateField}
                />
                <label htmlFor={`${id}-cat-${cat.name}`}>{cat.name}</label>
              </div>
            ))}
          </fieldset>

          <p>We only place cats within an hour of their foster home, so we also ask for your ZIP code.</p>

          <div>
            <label htmlFor={`${id}-name`}>
              Your name <span className="visit-modal__required">(required)</span>
            </label>
            <input
              className="visit-modal__input"
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required={true}
              value={values.name}
              onChange={updateField}
              aria-invalid={nameIsInvalid}
              aria-errormessage={nameIsInvalid ? `${id}-name-error` : null}
            />
            {showNameError && <p className="visit-modal__error" id={`${id}-name-error`}>Error: {nameError}</p>}
          </div>

          <div>
            <label htmlFor={`${id}-zip`}>
              ZIP code, 5 digits <span className="visit-modal__required">(required)</span>
            </label>
            <input
              className="visit-modal__input visit-modal__input--zip"
              id={`${id}-zip`}
              name="zip"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              required={true}
              value={values.zip}
              onChange={updateField}
              aria-invalid={zipIsInvalid}
              aria-errormessage={zipIsInvalid ? `${id}-zip-error` : null}
            />
            {showZipError && <p className="visit-modal__error" id={`${id}-zip-error`}>Error: {zipError}</p>}
          </div>

          <div className="visit-modal__buttons">
            <button className="visit-modal__send" type="submit">Send request</button>
            <button type="button" onClick={() => dialogRef.current.close()}>Close</button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export default VisitModal;
