// Write your code here
import './index.css'

const MatchCard = props => {
  const {recentMatcheslist} = props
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
  } = recentMatcheslist

  return (
    <li className="iplmatchCard">
      <img
        className="ipmatchCardimg"
        src={competing_team_logo}
        alt={competing_team}
      />
      <p>{competing_team}</p>
      <p>{result}</p>
      <p>{match_status}</p>
    </li>
  )
}
export default MatchCard
