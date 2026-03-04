import "./index.css";

const FamousCharList = (props) => {
  const { fetchedData } = props;
  return (
    <ul className="actorsContainer">
      {fetchedData.map((item) => (
        <li key={item.id} className="actorsList">
          <img className="images" src={item.image} alt={item.name} />
          <h3>{item.actor}</h3>
          <p>DOB: {item.dateOfBirth}</p>
        </li>
      ))}
    </ul>
  );
};

export default FamousCharList;
