import { Box } from "@mui/material";

import FurnitureHeader from "../../components/Admin/Furniture/FurnitureHeader";
import FurnitureTable from "../../components/Admin/Furniture/FurnitureTable";
import FurnitureDialog from "../../components/Admin/Furniture/FurnitureDailog";

const AdminFurniture = () => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        minHeight: "100vh",
        boxSizing: "border-box",

        p: {
          xs: 1,
          sm: 2,
          md: 2.5,
          lg: 3.5,
        },

        background: "#F4F1EA",

        overflowX: "auto",
        overflowY: "visible",

        "& > *": {
          maxWidth: "100%",
          boxSizing: "border-box",
        },
      }}
    >
      {/* Furniture Header */}
      <FurnitureHeader />

      {/* Furniture Table */}
      <FurnitureTable />

      {/* Furniture Dialog */}
      <FurnitureDialog />
    </Box>
  );
};

export default AdminFurniture;
