import "../App.css"

function ButtonCard({ image, buttonText }) {
  return (
    <>
      <div className='card'>
        <img src={image}/>
        <button>{buttonText}</button>
      </div>
    </>
  )
}

export default ButtonCard