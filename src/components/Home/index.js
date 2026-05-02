// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {isLoading: true, teamCardData: []}

  componentDidMount() {
    this.getTeamCardData()
  }

  getTeamCardData = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const formattedData = data.teams.map(eachItem => ({
      id: eachItem.id,
      name: eachItem.name,
      teamImageUrl: eachItem.team_image_url,
    }))
    // console.log(data)
    // console.log(formattedData)
    this.setState({teamCardData: formattedData, isLoading: false})
  }

  render() {
    const {isLoading, teamCardData} = this.state
    return (
      <div className="bg-container">
        <div className="bg-inner-container">
          <div className="logo-container">
            <img
              className="ipl-logo"
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl logo"
            />
            <h1 className="dashboard-h1">IPL Dashboard</h1>
          </div>
          {isLoading ? (
            <div testid="loader">
              <Loader type="Oval" color="#ffffff" height={50} width={50} />
            </div>
          ) : (
            <ul className="blogs-list">
              {teamCardData.map(each => (
                <TeamCard key={each.id} teamCardDataVal={each} />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}
export default Home
