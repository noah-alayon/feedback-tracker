import '../App.css'

function StatsCard({ vote, percentage, os }) {
  function Item(vote, percentage, os) {
    if (vote === 0) {
      return (
        <div className='card'>
          <p>No data collected yet</p>
        </div>
      )
    }
    return (
      <>
      <div className='card'>
        <p>{os}: {vote}</p>
        <p>{percentage}%</p>
      </div>
      </>
    )
  }

  return (
    <>
      {Item(vote, percentage, os)}
    </>
  )
}

export default StatsCard