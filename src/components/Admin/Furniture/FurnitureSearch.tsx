
import { Box, Button, InputBase } from "@mui/material";
import { FiSearch, FiSliders, FiX } from "react-icons/fi";

interface FurnitureSearchProps {
  search: string;
  setSearch: (value: string) => void;
  showAvailableOnly: boolean;
  onToggleAvailable: () => void;
}

const FurnitureSearch = ({
  search,
  setSearch,
  showAvailableOnly,
  onToggleAvailable,
}: FurnitureSearchProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "stretch", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        mb: 2.5,
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          height: { xs: 44, sm: 48 },
          display: "flex",
          alignItems: "center",
          gap: 1.3,
          px: { xs: 1.5, sm: 2 },
          borderRadius: "12px",
          bgcolor: "#FFFEFA",
          border: "1px solid #E5E0D5",
          transition: "all 0.2s ease",
          "&:focus-within": {
            borderColor: "#B58B39",
            boxShadow: "0 0 0 3px rgba(181,139,57,0.10)",
          },
        }}
      >
        <FiSearch size={18} color="#A17B30" />

        <InputBase
          fullWidth
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search furniture by name or category..."
          sx={{
            minWidth: 0,
            fontSize: { xs: 11, sm: 12 },
            color: "#17243D",
            "& input::placeholder": {
              color: "#9CA2AB",
              opacity: 1,
            },
          }}
        />

        {search && (
          <Box
            onClick={() => setSearch("")}
            sx={{
              display: "flex",
              cursor: "pointer",
              color: "#9299A6",
              flexShrink: 0,
              "&:hover": { color: "#17243D" },
            }}
          >
            <FiX size={17} />
          </Box>
        )}
      </Box>

      <Button
        fullWidth
        onClick={onToggleAvailable}
        startIcon={<FiSliders size={16} />}
        sx={{
          width: { xs: "100%", sm: "auto" },
          height: { xs: 44, sm: 48 },
          px: 2.2,
          borderRadius: "12px",
          textTransform: "none",
          fontSize: 11,
          fontWeight: 800,
          whiteSpace: "nowrap",
          color: showAvailableOnly ? "#FFFFFF" : "#17243D",
          bgcolor: showAvailableOnly ? "#17243D" : "#FFFEFA",
          border: "1px solid",
          borderColor: showAvailableOnly ? "#17243D" : "#E5E0D5",
          "&:hover": {
            bgcolor: showAvailableOnly ? "#263958" : "#F3EBDD",
            borderColor: "#B58B39",
          },
        }}
      >
        {showAvailableOnly ? "Available Only" : "All Inventory"}
      </Button>
    </Box>
  );
};

export default FurnitureSearch;
