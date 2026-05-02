// Write your code here
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetailsVal} = props
  const {
    id,
    umpires,
    result,
    man_of_the_match,
    date,
    venue,
    competing_team,
    competing_team_logo,
    first_innings,
    second_innings,
    match_status,
  } = latestMatchDetailsVal

  return (
    <li className="latestMatchval">
      <div>
        <p>{competing_team}</p>
        <p>{date}</p>
        <p>{man_of_the_match}</p>
        <p>{venue}</p>
      </div>
      <div>
        <img
          className="ipmatchCardimg"
          src={competing_team_logo}
          alt={competing_team}
        />
      </div>
      <div>
        <p>{competing_team}</p>
        <p>{first_innings}</p>
        <p>{second_innings}</p>
        <p>{match_status}</p>
        <p>{umpires}</p>
        <p>{result}</p>
      </div>
    </li>
  )
}
export default LatestMatch
