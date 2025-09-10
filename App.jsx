import { useEffect, useState } from "react";
import styled from "styled-components";
import SearchResult from "./components/SearchResult/SearchResult";

export const BASE_URL = "http://localhost:9000"

const App = () => {

  const [data, setData] = useState(null);
  const [filterData, setfilterData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedbutton, setSelectedbutton] = useState("All");


  useEffect(() => {
    const fetchFoodData = async () => {
      setLoading(true);
      try {

        const response = await fetch(BASE_URL)

        const json = await response.json();
        setData(json);
        setfilterData(json);
        setLoading(false);

      } catch (error) {
        setError("Error fetching data");
      }
    };
    fetchFoodData();
  }, []);
  //fetchFoodData();
  const searchFood = (e)=>{
    const searchValue = e.target.value;


    console.log(searchValue);
    if(searchValue==""){
      setfilterData(null)
    }
    const filter = data?.filter((food)=>
       food.name.toLowerCase().includes(searchValue.toLowerCase()));
        setfilterData(filter);

  };
  const  filterFood = (type)=>{
    if(type==="All"){
      setfilterData(data);
      setSelectedbutton("All");
      return;
    }
        const filter = data?.filter((food)=>
       food.type.toLowerCase().includes(type.toLowerCase()));
        setfilterData(filter);
        setSelectedbutton(type);
  }

  if (error) return <div>{error}</div>
  if (loading) return <div>Loading...</div>



  return (
    <>
      <Container>
        <TopContainer>
          <div className="logo">
            <img src="/Foody Zone.svg" alt="logo" />
          </div>
          <div className="search">
            <input onChange={searchFood} placeholder="Search Food" />
          </div>
        </TopContainer>

        <FilterContainer>
          <Button onClick={()=>filterFood("All")}>All</Button>
          <Button onClick={()=>filterFood("Breakfast")}>Breakfast</Button>
          <Button onClick={()=>filterFood("Lunch")}>Lunch</Button>
          <Button onClick={()=>filterFood("Dinner")}>Dinner</Button>
        </FilterContainer>


      </Container>
      <SearchResult data={filterData} />
    </>
  );
};

export default App;

export const Container = styled.div`
max-width: 1200px;
margin: 0 auto;

`;
const TopContainer = styled.section`
min-height: 140px;
display: flex;
align-items: center;
justify-content: space-between;
padding:16px;

.search{
input{
background-color: transparent;
border: 1px solid red;
color:white;
border-radius: 5px;
height:40px;
font-size: 16px;
padding: 0 10px;
}
}
`;
const FilterContainer = styled.section`
display: flex;
justify-content: center;
gap: 12px;
padding-bottom: 40px;

`;
export const Button = styled.button`
background:#FF4343;
border-radius: 5px;
padding: 6px 12px;
border: none;
color: white;
cursor: pointer;
&:hover{
background-color: #f22f2f}
`;
const FoodCardContainer = styled.section`
height: calc(100vh - 210px); 
background-image: url("/bg.png");
 background-size: cover;
 
`;
const FoodCards = styled.div`
`;