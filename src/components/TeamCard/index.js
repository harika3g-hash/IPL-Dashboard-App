// Write your code here
import './index.css'
import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {teamCardDataVal} = props
  const {id, name, teamImageUrl} = teamCardDataVal
  return (
    <li>
      <Link to={`/team-matches/${id}`} className="item-link">
        <div className="iplteamCard">
          <img className="iplteamCardimg" src={teamImageUrl} alt={name} />
          <p>{name}</p>
        </div>
      </Link>
    </li>
  )
}
export default TeamCard
