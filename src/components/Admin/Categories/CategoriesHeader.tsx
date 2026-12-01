import { Box, Button, InputAdornment, TextField, Typography } from "@mui/material";
import { FiPlus, FiSearch, FiTag } from "react-icons/fi";

interface CategoriesHeaderProps {
  searchTerm: string;
  onSearch: (value: string) => void;
  onAdd: () => void;
}

const CategoriesHeader = ({
  searchTerm,
  onSearch,
  onAdd,
}: CategoriesHeaderProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: 3,
        mb: 4,
      }}
    >
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <FiTag size={17} color="#B28A36" />
          <Typography
            sx={{
              color: "#B28A36",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Inventory Management
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: { xs: 25, md: 32 },
            fontWeight: 800,
            color: "#17243D",
            letterSpacing: -0.8,
          }}
        >
          Furniture Categories
        </Typography>

        <Typography sx={{ color: "#858B98", fontSize: 14, mt: 0.8 }}>
          Organize and manage the furniture collections in your store.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          width: { xs: "100%", md: "auto" },
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <TextField
          size="small"
          placeholder="Search categories..."
          value={searchTerm}
          onChange={(event) => onSearch(event.target.value)}
          sx={{
            width: { xs: "100%", sm: 240 },
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#FFFFFF",
              "& fieldset": { borderColor: "#E7E9ED" },
              "&:hover fieldset": { borderColor: "#DDBE70" },
              "&.Mui-focused fieldset": { borderColor: "#B28A36" },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FiSearch size={17} color="#9298A4" />
              </InputAdornment>
            ),
          }}
        />

        <Button
          onClick={onAdd}
          startIcon={<FiPlus size={18} />}
          variant="contained"
          sx={{
            px: 2.5,
            py: 1.1,
            borderRadius: 2,
            backgroundColor: "#17243D",
            color: "#FFFFFF",
            fontWeight: 700,
            textTransform: "none",
            whiteSpace: "nowrap",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#253858",
              boxShadow: "none",
            },
          }}
        >
          Add Category
        </Button>
      </Box>
    </Box>
  );
};

export default CategoriesHeader;