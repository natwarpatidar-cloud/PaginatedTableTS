import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import TablePagination from "@mui/material/TablePagination";
import { useGetUsers } from "../hooks/useGetUsers";
import type { User } from "../types/apiData";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function CustomizedTables() {
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [rows, setRows] = useState<User[]>([]);

  const { users, isSuccess } = useGetUsers({ page, limit });

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLimit(parseInt(event.target.value, 10));
    setPage(0);
  }; 

  useEffect(() => {
    if (isSuccess) {
      setRows(users?.data);
    }
  }, [isSuccess, users]);

  return (
    <>
      <Paper sx={{ width: "100%" }}>
        <TableContainer sx={{ maxHeight: 900 }}>
          <Table sx={{ minWidth: 700 }} stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <StyledTableCell align="left" style={{ minWidth: 170 }}>Picture</StyledTableCell>
                <StyledTableCell align="left" style={{ minWidth: 170 }}>Name</StyledTableCell>
                <StyledTableCell align="left" style={{ minWidth: 170 }}>Email</StyledTableCell>
                <StyledTableCell align="left" style={{ minWidth: 170 }}>Phone</StyledTableCell>
                <StyledTableCell align="left" style={{ minWidth: 170 }}>Gender</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows?.map((row) => (
                <StyledTableRow key={row.id}>
                  <StyledTableCell align="left" style={{ minWidth: 170 }}>
                    <img src={row.picture.thumbnail} className="w-10 h-10 rounded-full" />
                  </StyledTableCell>
                  <StyledTableCell align="left" style={{ minWidth: 170 }}>
                    {row.name.title} {row.name.first} {row.name.last}
                  </StyledTableCell>
                  <StyledTableCell align="left" style={{ minWidth: 170 }}>{row.email}</StyledTableCell>
                  <StyledTableCell align="left" style={{ minWidth: 170 }}>{row.phone}</StyledTableCell>
                  <StyledTableCell align="left" style={{ minWidth: 170 }}>{row.gender}</StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <TablePagination
        rowsPerPageOptions={[5, 10, 20]}
        component="div"
        count={500}
        rowsPerPage={limit}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
}