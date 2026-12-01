
import {
  Box,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  FiEdit2,
  FiTrash2,
  FiPackage,
} from "react-icons/fi";

export interface FurnitureItem {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Available" | "Rented" | "Out of Stock";
  image: string;
}

interface FurnitureTableProps {
  furniture: FurnitureItem[];
  onEdit: (item: FurnitureItem) => void;
  onDelete: (id: number) => void;
}

const statusStyles = {
  Available: {
    color: "#4F7650",
    bg: "#E8F0E5",
    dot: "#71956B",
  },
  Rented: {
    color: "#A16B31",
    bg: "#F8EDDB",
    dot: "#D29A4B",
  },
  "Out of Stock": {
    color: "#B65E51",
    bg: "#F8E8E4",
    dot: "#C66C5D",
  },
};

const FurnitureTable = ({
  furniture,
  onEdit,
  onDelete,
}: FurnitureTableProps) => {
  return (
    <Box
      sx={{
        overflow: "hidden",
        borderRadius: "19px",
        border: "1px solid #E8E2D6",
        bgcolor: "#FFFEFA",
        boxShadow: "0 9px 30px rgba(23,36,61,0.045)",
      }}
    >
      <Box
        sx={{
          px: { xs: 2, sm: 2.7 },
          py: 2.2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          borderBottom: "1px solid #EEE9DF",
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#17243D",
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "-0.3px",
            }}
          >
            Furniture Inventory
          </Typography>
          <Typography
            sx={{
              color: "#9299A6",
              fontSize: 10,
              mt: 0.5,
            }}
          >
            A complete overview of your furniture assets
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.8,
            px: 1.3,
            py: 0.8,
            bgcolor: "#F2EBDD",
            borderRadius: "9px",
          }}
        >
          <FiPackage size={14} color="#96712E" />
          <Typography
            sx={{
              color: "#96712E",
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            {furniture.length} ITEMS
          </Typography>
        </Box>
      </Box>

      <TableContainer
        sx={{
          overflowX: "auto",
          "&::-webkit-scrollbar": { height: 6 },
          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#D7C9A9",
            borderRadius: 10,
          },
        }}
      >
        <Table sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "#F5F2EB",
                "& th": {
                  py: 1.8,
                  color: "#817B6F",
                  fontSize: 9,
                  fontWeight: 800,
                  letterSpacing: "0.8px",
                  textTransform: "uppercase",
                  borderBottom: "1px solid #EAE5DA",
                  whiteSpace: "nowrap",
                },
              }}
            >
              <TableCell sx={{ pl: 2.5 }}>Furniture</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Rental Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center" sx={{ pr: 2.5 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {furniture.length > 0 ? (
              furniture.map((item) => {
                const status =
                  statusStyles[item.status] ??
                  statusStyles["Out of Stock"];

                return (
                  <TableRow
                    key={item.id}
                    sx={{
                      transition: "background 0.2s ease",
                      "&:hover": { bgcolor: "#FBF7EF" },
                      "& td": {
                        py: 1.7,
                        borderBottom: "1px solid #F0ECE4",
                      },
                      "&:last-child td": { borderBottom: "none" },
                    }}
                  >
                    <TableCell sx={{ pl: 2.5 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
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
                            bgcolor: "#EDE8DD",
                            border: "1px solid #E8E1D5",
                          }}
                        />

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              color: "#17243D",
                              fontSize: 12,
                              fontWeight: 800,
                            }}
                          >
                            {item.name}
                          </Typography>
                          <Typography
                            sx={{
                              mt: 0.4,
                              color: "#A19A8D",
                              fontSize: 9,
                            }}
                          >
                            FR-{String(item.id).padStart(3, "0")}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={item.category}
                        size="small"
                        sx={{
                          height: 25,
                          borderRadius: "7px",
                          bgcolor: "#F0E9DA",
                          color: "#766344",
                          fontSize: 9,
                          fontWeight: 700,
                          "& .MuiChip-label": { px: 1.1 },
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{
                          color: "#17243D",
                          fontSize: 12,
                          fontWeight: 800,
                          whiteSpace: "nowrap",
                        }}
                      >
                        ₹{item.price.toLocaleString("en-IN")}
                        <Typography
                          component="span"
                          sx={{
                            color: "#A39B8D",
                            fontSize: 9,
                            fontWeight: 500,
                            ml: 0.5,
                          }}
                        >
                          / month
                        </Typography>
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{
                          color: item.stock <= 2 ? "#B65E51" : "#17243D",
                          fontSize: 13,
                          fontWeight: 800,
                        }}
                      >
                        {String(item.stock).padStart(2, "0")}
                      </Typography>
                      <Typography
                        sx={{ color: "#A39B8D", fontSize: 9 }}
                      >
                        Units
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.7,
                          px: 1.1,
                          py: 0.7,
                          borderRadius: "7px",
                          bgcolor: status.bg,
                        }}
                      >
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            bgcolor: status.dot,
                          }}
                        />
                        <Typography
                          sx={{
                            color: status.color,
                            fontSize: 9,
                            fontWeight: 800,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.status}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell align="center" sx={{ pr: 2.5 }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          gap: 0.8,
                        }}
                      >
                        <Tooltip title="Edit furniture">
                          <IconButton
                            onClick={() => onEdit(item)}
                            size="small"
                            aria-label={`Edit ${item.name}`}
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "9px",
                              color: "#9A742F",
                              bgcolor: "#F8F0DF",
                              "&:hover": {
                                bgcolor: "#DDBE70",
                                color: "#17243D",
                              },
                            }}
                          >
                            <FiEdit2 size={14} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete furniture">
                          <IconButton
                            onClick={() => onDelete(item.id)}
                            size="small"
                            aria-label={`Delete ${item.name}`}
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "9px",
                              color: "#B65E51",
                              bgcolor: "#F9ECE9",
                              "&:hover": {
                                bgcolor: "#B65E51",
                                color: "#FFFFFF",
                              },
                            }}
                          >
                            <FiTrash2 size={14} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={6}>
                  <Box
                    sx={{
                      py: 7,
                      textAlign: "center",
                    }}
                  >
                    <FiPackage size={28} color="#B58B39" />
                    <Typography
                      sx={{
                        mt: 1,
                        color: "#17243D",
                        fontWeight: 800,
                        fontSize: 14,
                      }}
                    >
                      No furniture found
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.5,
                        color: "#9299A6",
                        fontSize: 11,
                      }}
                    >
                      Try another search or category.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          px: 2.5,
          py: 1.5,
          bgcolor: "#FAF8F2",
          borderTop: "1px solid #EEE9DF",
        }}
      >
        <Typography sx={{ color: "#9B9589", fontSize: 10 }}>
          Showing {furniture.length} furniture items
        </Typography>
      </Box>
    </Box>
  );
};

export default FurnitureTable;
