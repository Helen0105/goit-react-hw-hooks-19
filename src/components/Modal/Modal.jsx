import './Modal.css';
import { useEffect } from 'react';


function Modal({ image, onClose }) {

useEffect(()=>{
const handleEscClose = (evt) => {
  if(evt.code === 'Escape'){
    onClose()
  }
}

window.addEventListener('keydown', handleEscClose)


return()=>{
  window.removeEventListener('keydown', handleEscClose)
}
}, [onClose])


  const handleBackdropClick = (evt) => {
  if(evt.target === evt.currentTarget)
    onClose()
}


  return (
    <div  onClick={handleBackdropClick} className="overlay" >
      <div className="modal">
        <img src={image} alt="" />
      </div>
    </div>
  );
}

export default Modal;
