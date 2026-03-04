import { useState, useEffect } from "react";
import { TailSpin } from "react-loader-spinner";
import FamousCharList from "../SuccessView";
import FailureView from "../FailureView";
import "./index.css";

const projectStages = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  pending: "PENDING",
};

const HarryPotterChar = () => {
  const [projectStatus, setProjectStatus] = useState(projectStages.initial);
  const [initialList, setList] = useState([]);

  useEffect(() => {
    setProjectStatus(projectStages.pending);
    const fetchData = async () => {
      const apiResponse = await fetch(
        "https://hp-api.onrender.com/api/characters",
      );
      const jsonData = await apiResponse.json();
      if (apiResponse.ok) {
        setList(jsonData.slice(0, 10));
        setProjectStatus(projectStages.success);
      } else {
        setProjectStatus(projectStages.failure);
      }
    };
    fetchData();
  }, []);

  const renderSuccessView = () => (
    <div>
      <FamousCharList fetchedData={initialList} />
    </div>
  );

  const renderFailureView = () => (
    <div>
      <FailureView />
    </div>
  );

  const renderLoaderView = () => (
    <div className="loaderSpinner">
      <TailSpin height="50px" width="50px" color="blue" />
    </div>
  );

  const renderProjectUi = () => {
    switch (projectStatus) {
      case "PENDING":
        return renderLoaderView();
      case "SUCCESS":
        return renderSuccessView();
      case "FAILURE":
        return renderFailureView();
      default:
        return null;
    }
  };
  return <div>{renderProjectUi()}</div>;
};

export default HarryPotterChar;
