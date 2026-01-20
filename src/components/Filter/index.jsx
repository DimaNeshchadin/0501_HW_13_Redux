import { connect } from "react-redux";
import { setFilter } from "../../redux/action";
import styles from "./Filter.module.css";

function Filter({ setFilter }) {
  const handleChange = (event) => {
    setFilter(event.target.value);
  };

  return <input type="text" className={styles.input} onChange={handleChange} />;
}

export default connect(null, { setFilter })(Filter);
