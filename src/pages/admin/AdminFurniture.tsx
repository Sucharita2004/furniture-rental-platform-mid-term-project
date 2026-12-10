
import { Box } from "@mui/material";

import FurnitureHeader from "../../components/Admin/Furniture/FurnitureHeader";
import FurnitureTable from "../../components/Admin/Furniture/FurnitureTable";
import FurnitureDialog from "../../components/Admin/Furniture/FurnitureDailog";

const AdminFurniture = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        p: { xs: 1.5, sm: 2.5, md: 3.5 },
        background: "#F4F1EA",
        overflow: "hidden",
      }}
    >
      <FurnitureHeader />
      <FurnitureTable />
      <FurnitureDialog />
    </Box>
  );
};

export default AdminFurniture;
