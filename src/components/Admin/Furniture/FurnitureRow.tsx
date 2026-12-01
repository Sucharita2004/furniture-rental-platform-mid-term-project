
import {
  Box,
  Chip,
  IconButton,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";

import { FiEdit2, FiTrash2 } from "react-icons/fi";

export interface FurnitureItem {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Available" | "Rented" | "Out of Stock";
  image: string;
}

interface FurnitureRowProps {
  item: FurnitureItem;
  onEdit: (item: FurnitureItem) => void;
  onDelete: (id: number) => void;
}

const FurnitureRow = ({
  item,
  onEdit,
  onDelete,
}: FurnitureRowProps) => {
  const statusStyles = {
    Available: {
      bgcolor: "#E8F5EC",
      color: "#218653",
      dot: "#218653",
    },
    Rented: {
      bgcolor: "#FFF3DE",
      color: "#B7791F",
      dot: "#D69B35",
    },
    "Out of Stock": {
      bgcolor: "#FDECEC",
      color: "#C74646",
      dot: "#C74646",
    },
  };

  const currentStatus = statusStyles[item.status];

  return (
    <TableRow
      hover
      sx={{
        "&:hover": {
          bgcolor: "#FBFAF6",
        },
        "&:last-child td": {
          borderBottom: 0,
        },
        transition: "background 0.2s ease",
      }}
    >
      {/* Furniture Image and Name */}
      <TableCell sx={{ py: 1.8, px: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.7,
            minWidth: 220,
          }}
        >
          <Box
            component="img"
            src={item.image}
            alt={item.name}
            sx={{
              width: 66,
              height: 60,
              objectFit: "cover",
              borderRadius: "11px",
              bgcolor: "#F0EFEA",
              border: "1px solid #ECEAE3",
              flexShrink: 0,
            }}
          />

          <Box>
            <Typography
              sx={{
                color: "#17243D",
                fontSize: 13,
                fontWeight: 750,
              }}
            >
              {item.name}
            </Typography>

            <Typography
              sx={{
                color: "#A0A5AF",
                fontSize: 10,
                mt: 0.6,
              }}
            >
              ID: FR-{String(item.id).padStart(3, "0")}
            </Typography>
          </Box>
        </Box>
      </TableCell>

      {/* Category */}
      <TableCell>
        <Typography
          sx={{
            color: "#667085",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          {item.category}
        </Typography>
      </TableCell>

      {/* Rental Price */}
      <TableCell>
        <Typography
          sx={{
            color: "#17243D",
            fontSize: 13,
            fontWeight: 750,
            whiteSpace: "nowrap",
          }}
        >
          ₹{item.price.toLocaleString("en-IN")}
          <Typography
            component="span"
            sx={{
              color: "#9299A6",
              fontSize: 10,
              fontWeight: 500,
            }}
          >
            {" "}/ month
          </Typography>
        </Typography>
      </TableCell>

      {/* Stock */}
      <TableCell>
        <Typography
          sx={{
            color: "#17243D",
            fontSize: 13,
            fontWeight: 650,
          }}
        >
          {item.stock}
        </Typography>
      </TableCell>

      {/* Status */}
      <TableCell>
        <Chip
          label={item.status}
          size="small"
          sx={{
            bgcolor: currentStatus.bgcolor,
            color: currentStatus.color,
            fontSize: 10,
            fontWeight: 700,
            height: 26,
            borderRadius: "7px",
            "& .MuiChip-label": {
              px: 1.2,
            },
          }}
        />
      </TableCell>

      {/* Actions */}
      <TableCell align="center">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 0.8,
          }}
        >
          <IconButton
            aria-label="Edit furniture"
            onClick={() => onEdit(item)}
            sx={{
              width: 34,
              height: 34,
              color: "#64748B",
              border: "1px solid #ECEEF2",
              borderRadius: "9px",
              "&:hover": {
                color: "#A17B30",
                bgcolor: "#FFF7E5",
                borderColor: "#E9D9B4",
              },
            }}
          >
            <FiEdit2 size={15} />
          </IconButton>

          <IconButton
            aria-label="Delete furniture"
            onClick={() => onDelete(item.id)}
            sx={{
              width: 34,
              height: 34,
              color: "#9A9FAA",
              border: "1px solid #ECEEF2",
              borderRadius: "9px",
              "&:hover": {
                color: "#D14343",
                bgcolor: "#FDECEC",
                borderColor: "#F3D0D0",
              },
            }}
          >
            <FiTrash2 size={15} />
          </IconButton>
        </Box>
      </TableCell>
    </TableRow>
  );
};

export default FurnitureRow;
