
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteStudent } from "../Redux/Studentslice/studentslices";
import { useNavigate } from "react-router-dom";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Typography,
  Box,
} from "@mui/material";

const Studentdata = () => {
  const { students } = useSelector(
    (state) => state.studentSlice
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleEdit = (item) => {
    navigate(`/addStudents/${item.id}`);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        fontWeight="bold"
      >
        Students Information
      </Typography>

      <TableContainer
        component={Paper}
        elevation={4}
        sx={{
          maxHeight: 500,
          overflowX: "auto",
          overflowY: "auto",
          borderRadius: 2,
        }}
      >
        <Table stickyHeader sx={{ minWidth: 1200 }}>
          <TableHead>
            <TableRow>
              <TableCell>
                <b>Student ID</b>
              </TableCell>
              <TableCell>
                <b>Name</b>
              </TableCell>
              <TableCell>
                <b>Father Name</b>
              </TableCell>
              <TableCell>
                <b>DOB</b>
              </TableCell>
              <TableCell>
                <b>Class</b>
              </TableCell>
              <TableCell>
                <b>Guardian</b>
              </TableCell>
              <TableCell>
                <b>Contact</b>
              </TableCell>
              <TableCell>
                <b>Last Institute</b>
              </TableCell>
              <TableCell align="center">
                <b>Action</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {students && students.length > 0 ? (
              students.map((std) => (
                <TableRow key={std.id}>
                  <TableCell>{std.id}</TableCell>
                  <TableCell>{std.name}</TableCell>
                  <TableCell>
                    {std.fathername}
                  </TableCell>
                  <TableCell>{std.dob}</TableCell>
                  <TableCell>{std.class}</TableCell>
                  <TableCell>
                    {std.guardian}
                  </TableCell>
                  <TableCell>
                    {std.guardiancontact}
                  </TableCell>
                  <TableCell>
                    {std.rollno}
                  </TableCell>

                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() =>
                        dispatch(
                          deleteStudent(std.id)
                        )
                      }
                    >
                      Delete
                    </Button>

                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      sx={{ ml: 1 }}
                      onClick={() =>
                        handleEdit(std)
                      }
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={9}
                  align="center"
                >
                  No Students Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Studentdata;

