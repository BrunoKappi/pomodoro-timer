import clsx from "clsx";
import { NoData, Title } from "./common";
import classes from "./Detail.module.css";

const rows = [
  { date: "2024-04-01", minutes: 30 },
  { date: "2024-04-02", minutes: 45 },
  { date: "2024-04-03", minutes: 60 },
];

function Table() {
  return (
    <table className={classes.table}>
      <tr className={clsx(classes.row, classes.headerRow)}>
        <th className={classes.header}>Date</th>
        <th className={classes.header}>Minutes</th>
      </tr>
    </table>
  );
}

export default function Detail() {
  return (
    <div>
      <Title>Focus Time Detail</Title>
      <NoData />
      <Table />
    </div>
  );
}
