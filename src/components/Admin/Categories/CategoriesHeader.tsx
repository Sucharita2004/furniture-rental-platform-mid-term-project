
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
        alignItems: { xs: "stretch", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: { xs: 2.5, md: 3 },
        mb: { xs: 3, md: 4 },
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <FiTag size={17} color="#B28A36" />

          <Typography
            sx={{
              color: "#B28A36",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: { xs: 1.3, sm: 2 },
              textTransform: "uppercase",
            }}
          >
            Inventory Management
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: { xs: 23, sm: 28, md: 32 },
            fontWeight: 800,
            color: "#17243D",
            letterSpacing: -0.8,
            lineHeight: 1.2,
          }}
        >
          Furniture Categories
        </Typography>

        <Typography
          sx={{
            color: "#858B98",
            fontSize: { xs: 12, sm: 14 },
            mt: 0.8,
            lineHeight: 1.6,
          }}
        >
          Organize and manage the furniture collections in your store.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          width: { xs: "100%", md: "auto" },
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "stretch",
          flexShrink: 0,
        }}
      >
        <TextField
          size="small"
          fullWidth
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
          fullWidth
          startIcon={<FiPlus size={18} />}
          variant="contained"
          sx={{
            width: { xs: "100%", sm: "auto" },
            px: 2.5,
            py: 1.1,
            minHeight: 40,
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
