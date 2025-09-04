import { useCallback } from "react";
import DashboardItem from "./DashboardItem.component";
import { useSelector } from "react-redux";

const Dashboard = ({ data, onPaginationClick }) => {
  const selectedData = (state) => state.data.pagination;
  const paginationData = useSelector(selectedData);

  const handlePaginationNextClick = useCallback(() => {
    onPaginationClick(paginationData.next);
  }, [onPaginationClick, paginationData.next]);

  const handlePaginationPreviousClick = useCallback(() => {
    onPaginationClick(paginationData.previous);
  }, [onPaginationClick, paginationData.previous]);

  return (
    <>
      <div className="dashboard-grid">
        {data.map((item) => (
          <DashboardItem key={item.name} data={item} />
        ))}
      </div>

      <div className="pagination-button-container">
        <button
          disabled={!paginationData.previous}
          onClick={handlePaginationPreviousClick}
        >
          Previous
        </button>

        <button
          disabled={!paginationData.next}
          onClick={handlePaginationNextClick}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Dashboard;
