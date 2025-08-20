import styled from 'styled-components'

export const MainContainer = styled.div`
  background-color: #eef4f7;
  min-height: 100vh;
  width: 100vw;
  padding: 20px;
  display: flex;
  flex-direction: column;
`

export const MainHeading = styled.h1`
  font-family: Roboto;
  font-size: 30px;
  color: #334155;
  text-align: center;

  @media screen and (min-width: 767px) {
    font-size: 35px;
  }
`

export const UnderLine = styled.hr`
  width: 178px;
  height: 5px;
  background-color: #52bbf0;
  text-align: center;
  align-self: center;
  border: none;
  border-radius: 4px;

  @media screen and (min-width: 767px) {
    width: 195px;
  }
`

export const ListContainerElement = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 30px;
  flex-wrap: wrap;
  margin-top: 15px;

  @media screen and (min-width: 767px) {
    flex-direction: row;
    justify-content: space-between;
    padding: 30px;
  }
`

export const ListElement = styled.li`
  display: flex;
  flex-direction: column;

  @media screen and (min-width: 767px) {
    width: 40%;
  }
`

export const ImgElement = styled.img`
  height: 200px;
  width: 350px;
  border-radius: 14px;

  @media screen and (min-width: 767px) {
    width: 100%;
  }
`

export const PlaceNameHeadingElement = styled.h1`
  font-family: Roboto;
  font-size: 22px;
  color: #475569;
  margin: 10px;

  @media screen and (min-width: 767px) {
    font-size: 25px;
  }
`

export const PlaceParaElement = styled.p`
  font-family: Roboto;
  font-size: 16px;
  color: #64748b;
  margin: 10px;

  @media screen and (min-width: 767px) {
    font-size: 20px;
  }
`

export const LoderContainerElement = styled.div`
  align-self: center;
  margin-top: 250px;

  @media screen and (min-width: 767px) {
    margin-top: 250px;
  }
`
