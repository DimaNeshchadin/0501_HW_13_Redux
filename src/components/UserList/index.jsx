import { connect } from "react-redux";
import UserItem from "../UserItem";
import styles from "./UserList.module.css";

function UserList({ users, filter }) {
  //   console.log("users", users);
  //   console.log("filter", filter);

  const filterUsers = users.filter((user) =>
    user.name.toLowerCase().includes((filter || "").toLowerCase()),
  );

  //   console.log("filteredUsers", filterUsers);

  return (
    <ul className={styles.list}>
      {filterUsers.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </ul>
  );
}

const mapStateToProps = (state) => ({
  users: state.users,
  filter: state.filter,
});

export default connect(mapStateToProps)(UserList);
