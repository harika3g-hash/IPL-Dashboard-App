// Write your code here

import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {iplTeamMatchData: {}, isLoading: true}

  componentDidMount() {
    this.getBlogItemData()
  }

  getBlogItemData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
    }
    console.log(updatedData)
    this.setState({iplTeamMatchData: updatedData, isLoading: false})
  }

  render() {
    const {iplTeamMatchData, isLoading} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = iplTeamMatchData
    // let {date}=latestMatchDetails
    return (
      <div className="bg-container-ipl">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="TailSpin" color="#00bfff" height={50} width={50} />
          </div>
        ) : (
          <div className="team-match-main-conytainer">
            <div>
              <img src={teamBannerUrl} alt="team banner" />
            </div>
            <div>
              <p className="latest-matches">Latest Matches</p>
              <ul className="latest-Container">
                <LatestMatch
                  uid={latestMatchDetails.id}
                  latestMatchDetailsVal={latestMatchDetails}
                />
              </ul>
            </div>
            <div>
              <ul className="matchCard-Container">
                {recentMatches.map(each => (
                  <MatchCard uid={each.id} recentMatcheslist={each} />
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    )
  }
}
export default TeamMatches
