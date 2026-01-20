import styles from "./UserItem.module.css";

function UserItem({ user }) {
  return <li className={styles.listItem}>{user.name}</li>;
}

export default UserItem;
