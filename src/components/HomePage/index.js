import {Component} from 'react'

import Loader from 'react-loader-spinner'

import {
  MainContainer,
  MainHeading,
  UnderLine,
  ListContainerElement,
  ListElement,
  ImgElement,
  PlaceNameHeadingElement,
  PlaceParaElement,
  LoderContainerElement,
} from './styledComponents'

class HomeComponent extends Component {
  state = {travelData: [], isLoading: true}

  componentDidMount() {
    this.getFetchDetail()
  }

  getFetchDetail = async () => {
    this.setState({isLoading: true})
    const url = `https://apis.ccbp.in/tg/packages`
    const option = {method: 'GET'}
    const response = await fetch(url, option)
    const data = await response.json()
    const {packages} = data
    const snakeToCamelData = packages.map(each => ({
      description: each.description,
      id: each.id,
      imageUrl: each.image_url,
      name: each.name,
    }))
    console.table(snakeToCamelData)
    this.setState({travelData: snakeToCamelData, isLoading: false})
  }

  render() {
    const {travelData, isLoading} = this.state
    return (
      <MainContainer>
        <MainHeading>Travel Guide</MainHeading>
        <UnderLine />
        {isLoading && (
          <LoderContainerElement data-testid="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </LoderContainerElement>
        )}
        {!isLoading && (
          <ListContainerElement>
            {travelData.map(each => (
              <ListElement key={each.id}>
                <ImgElement src={each.imageUrl} alt={each.name} />
                <PlaceNameHeadingElement>{each.name}</PlaceNameHeadingElement>
                <PlaceParaElement>{each.description}</PlaceParaElement>
              </ListElement>
            ))}
          </ListContainerElement>
        )}
      </MainContainer>
    )
  }
}
export default HomeComponent
