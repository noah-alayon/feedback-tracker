import "../App.css"

function ButtonCard({ image, buttonText, onClick }) {
  return (
    <>
      <div className='card'>
        <img src={image}/>
        <button onClick={onClick}>{buttonText}</button>
      </div>
    </>
  )
}

export default ButtonCard