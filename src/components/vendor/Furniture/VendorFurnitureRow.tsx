
import {
  Box,
  IconButton,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  FiEdit2,
  FiTrash2,
  FiImage,
  FiAlertCircle,
  FiSend,
} from "react-icons/fi";

import {
  getVendorFurnitureImageUrl,
} from "../../../services/helper/api-functions/vendor/vendorFurniture.function";

import type {
  VendorFurniture,
} from "../../../types/interface/vendor/VendorFurniture.interface";

interface VendorFurnitureRowProps {
  item: VendorFurniture;
  categoryName: string;
  onEdit: (item: VendorFurniture) => void;
  onDelete: (item: VendorFurniture) => void;
}

const approvalStyles = {
  pending: {
    label: "Pending review",
    color: "#9A7028",
    background: "#FFF7E6",
    dot: "#C18A2C",
  },
  approved: {
    label: "Approved",
    color: "#39734B",
    background: "#EDF6EF",
    dot: "#4D9561",
  },
  rejected: {
    label: "Rejected",
    color: "#B94D48",
    background: "#FDF0EE",
    dot: "#C65C55",
  },
};

const VendorFurnitureRow = ({
  item,
  categoryName,
  onEdit,
  onDelete,
}: VendorFurnitureRowProps) => {
  const approvalStatus = item.approvalStatus ?? "pending";

  const approval =
    approvalStyles[approvalStatus] ?? approvalStyles.pending;

  return (
    <TableRow
      hover
      sx={{
        backgroundColor: "#FFFFFF",
        transition: "background-color 0.2s ease",

        "&:nth-of-type(even)": {
          backgroundColor: "#FCFBF8",
        },

        "& td": {
          borderBottom: "1px solid #EEECE6",
          py: { xs: 1.2, sm: 1.8 },
          px: { xs: 1, sm: 1.8 },
          verticalAlign: "middle",
        },

        "&:hover": {
          backgroundColor: "#F8F6F0 !important",
        },
      }}
    >
      {/* Image */}
      <TableCell sx={{ width: 90 }}>
        <Box
          sx={{
            width: { xs: 54, sm: 68 },
            height: { xs: 52, sm: 64 },
            p: 0.4,
            borderRadius: "10px",
            backgroundColor: "#F3F0E8",
            border: "1px solid #EAE5D9",
          }}
        >
          {item.image ? (
            <Box
              component="img"
              src={getVendorFurnitureImageUrl(item.image)}
              alt={item.name}
              sx={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
                borderRadius: "7px",
              }}
            />
          ) : (
            <Box
              sx={{
                height: "100%",
                display: "grid",
                placeItems: "center",
                color: "#A18B5D",
              }}
            >
              <FiImage size={20} />
            </Box>
          )}
        </Box>
      </TableCell>

      {/* Furniture Details */}
      <TableCell sx={{ minWidth: 180, maxWidth: 250 }}>
        <Typography
          sx={{
            color: "#17243D",
            fontSize: { xs: 11, sm: 12.5 },
            fontWeight: 750,
            lineHeight: 1.5,
            overflowWrap: "anywhere",
          }}
        >
          {item.name}
        </Typography>

        <Typography
          sx={{
            mt: 0.8,
            color: "#A18449",
            fontSize: 8.5,
            fontWeight: 750,
            letterSpacing: 0.7,
          }}
        >
          REF. {item.$id.slice(0, 12).toUpperCase()}
        </Typography>
      </TableCell>

      {/* Category */}
      <TableCell sx={{ minWidth: 125 }}>
        <Typography
          sx={{
            display: "inline-block",
            px: 1.1,
            py: 0.65,
            borderRadius: "6px",
            backgroundColor: "#F3F0E8",
            color: "#77633D",
            border: "1px solid #EAE4D7",
            fontSize: 10,
            fontWeight: 650,
            whiteSpace: "normal",
            overflowWrap: "anywhere",
          }}
        >
          {categoryName || "Unknown Category"}
        </Typography>
      </TableCell>

      {/* Price */}
      <TableCell sx={{ minWidth: 110 }}>
        <Typography
          sx={{
            color: "#17243D",
            fontSize: { xs: 12, sm: 14 },
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          ₹{item.pricePerDay}

          <Typography
            component="span"
            sx={{
              ml: 0.4,
              color: "#85878A",
              fontSize: 9,
              fontWeight: 500,
            }}
          >
            /day
          </Typography>
        </Typography>

        {item.originalPrice > item.pricePerDay && (
          <Typography
            sx={{
              mt: 0.3,
              color: "#99958C",
              fontSize: 9.5,
              textDecoration: "line-through",
            }}
          >
            ₹{item.originalPrice}
          </Typography>
        )}
      </TableCell>

      {/* Stock */}
      <TableCell sx={{ minWidth: 85 }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 34,
            height: 30,
            px: 1,
            borderRadius: "7px",
            backgroundColor:
              item.stock > 0 ? "#EDF4ED" : "#FDF0EE",
            color: item.stock > 0 ? "#47764D" : "#B94D48",
            fontSize: 11,
            fontWeight: 800,
          }}
        >
          {item.stock}
        </Box>
      </TableCell>

      {/* Availability */}
      <TableCell sx={{ minWidth: 115 }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.7,
            whiteSpace: "nowrap",
          }}
        >
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: item.isAvailable
                ? "#4D9561"
                : "#C65C55",
              flexShrink: 0,
            }}
          />

          <Typography
            sx={{
              color: item.isAvailable ? "#39734B" : "#B94D48",
              fontSize: 10,
              fontWeight: 650,
            }}
          >
            {item.isAvailable ? "Available" : "Unavailable"}
          </Typography>
        </Box>
      </TableCell>

      {/* Approval Status */}
      <TableCell sx={{ minWidth: 145 }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.8,
            px: 1.1,
            py: 0.75,
            borderRadius: "7px",
            backgroundColor: approval.background,
            whiteSpace: "nowrap",
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: approval.dot,
              flexShrink: 0,
            }}
          />

          <Typography
            sx={{
              color: approval.color,
              fontSize: 9.5,
              fontWeight: 750,
            }}
          >
            {approval.label}
          </Typography>
        </Box>

        {approvalStatus === "rejected" &&
          item.rejectionReason && (
            <Tooltip title={item.rejectionReason} arrow>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  mt: 0.8,
                  cursor: "help",
                  color: "#B94D48",
                }}
              >
                <FiAlertCircle size={11} />

                <Typography
                  sx={{
                    fontSize: 9,
                    maxWidth: 135,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  Rejection reason
                </Typography>
              </Box>
            </Tooltip>
          )}
      </TableCell>

      {/* Actions */}
      <TableCell align="center" sx={{ minWidth: 150 }}>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          gap={{ xs: 0.5, sm: 0.8 }}
        >
          <Tooltip
            title={
              approvalStatus === "rejected"
                ? "Edit rejected furniture"
                : approvalStatus === "approved"
                  ? "Edit and submit for reapproval"
                  : "Edit furniture"
            }
            arrow
          >
            <IconButton
              onClick={() => onEdit(item)}
              size="small"
              sx={{
                width: { xs: 29, sm: 32 },
                height: { xs: 29, sm: 32 },
                color: "#8D6D32",
                backgroundColor: "#F5F0E4",
                border: "1px solid #E9DFC9",
                borderRadius: "8px",

                "&:hover": {
                  backgroundColor: "#17243D",
                  color: "#FFFFFF",
                },
              }}
            >
              <FiEdit2 size={14} />
            </IconButton>
          </Tooltip>

          {approvalStatus === "rejected" && (
            <Tooltip
              title="Edit and resubmit for approval"
              arrow
            >
              <IconButton
                onClick={() => onEdit(item)}
                size="small"
                sx={{
                  width: { xs: 29, sm: 32 },
                  height: { xs: 29, sm: 32 },
                  color: "#39734B",
                  backgroundColor: "#EDF6EF",
                  border: "1px solid #D5E8D8",
                  borderRadius: "8px",

                  "&:hover": {
                    backgroundColor: "#39734B",
                    color: "#FFFFFF",
                  },
                }}
              >
                <FiSend size={14} />
              </IconButton>
            </Tooltip>
          )}

          <Tooltip title="Delete furniture" arrow>
            <IconButton
              onClick={() => onDelete(item)}
              size="small"
              sx={{
                width: { xs: 29, sm: 32 },
                height: { xs: 29, sm: 32 },
                color: "#B94D48",
                backgroundColor: "#FDF0EE",
                border: "1px solid #F0DEDA",
                borderRadius: "8px",

                "&:hover": {
                  backgroundColor: "#B94D48",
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
};

export default VendorFurnitureRow;
