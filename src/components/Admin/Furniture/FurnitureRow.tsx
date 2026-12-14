
import {
  Avatar,
  Box,
  Chip,
  IconButton,
  MenuItem,
  Select,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  FiEdit2,
  FiTrash2,
  FiInfo,
} from "react-icons/fi";

import { useAppSelector } from "../../../hooks/useRedux";

import {
  getFurnitureImageUrl,
} from "../../../services/helper/api-functions/admin/adminFurniture.function";

import type {
  FurnitureRowProps,
} from "../../../types/interface/Admin/AdminFurniture.interface";

type ApprovalStatus = "pending" | "approved" | "rejected";

const FurnitureRow = ({
  item,
  onEdit,
  onDelete,
  onReview,
}: FurnitureRowProps) => {
  const categories = useAppSelector(
    (state) => state.category.adminCategories,
  );

  const categoryName =
    categories?.find(
      (category) => category.$id === item.categoryId,
    )?.name ?? "Unknown Category";

  const approvalStatus: ApprovalStatus =
    item.approvalStatus ?? "approved";

  const isVendorFurniture = Boolean(item.vendorId);

  const handleApprovalChange = (status: ApprovalStatus) => {
    if (!onReview || status === "pending") return;

    onReview(item, status);
  };

  const getApprovalColors = () => {
    switch (approvalStatus) {
      case "approved":
        return {
          background: "#E5F1E7",
          color: "#347348",
          border: "#CFE3D2",
        };

      case "rejected":
        return {
          background: "#FBECE9",
          color: "#C45C56",
          border: "#F2D9D4",
        };

      default:
        return {
          background: "#FFF3D9",
          color: "#A87922",
          border: "#EEDBB9",
        };
    }
  };

  const approvalColors = getApprovalColors();

  return (
    <TableRow
      hover
      sx={{
        backgroundColor: "#FFFEFB",
        transition: "all 0.25s ease",
        "& td": {
          borderColor: "#EEE9E0",
          py: { xs: 1.3, sm: 1.8 },
          px: { xs: 0.8, sm: 1 },
          overflowWrap: "anywhere",
          verticalAlign: "middle",
        },
        "&:hover": {
          backgroundColor: "#F8F4EB",
        },
        "&:hover .furniture-avatar": {
          transform: "scale(1.06)",
        },
      }}
    >
      {/* Furniture Image */}
      <TableCell>
        <Box
          sx={{
            width: { xs: 42, sm: 55 },
            height: { xs: 42, sm: 55 },
            p: 0.5,
            borderRadius: "11px",
            background: "#F1EBDD",
            border: "1px solid #E9DFC9",
          }}
        >
          <Avatar
            className="furniture-avatar"
            variant="rounded"
            src={getFurnitureImageUrl(item.image)}
            alt={item.name}
            sx={{
              width: "100%",
              height: "100%",
              borderRadius: "9px",
              backgroundColor: "#E8E2D6",
              transition: "transform 0.3s ease",
            }}
          />
        </Box>
      </TableCell>

      {/* Furniture Details */}
      <TableCell>
        <Typography
          sx={{
            fontSize: { xs: 10, sm: 11.5 },
            fontWeight: 800,
            color: "#17243D",
            overflowWrap: "anywhere",
          }}
        >
          {item.name}
        </Typography>

        <Typography
          sx={{
            mt: 0.6,
            fontSize: { xs: 7, sm: 8 },
            color: "#A49B89",
            letterSpacing: 0.3,
            overflowWrap: "anywhere",
          }}
        >
          REF. {item.$id}
        </Typography>

        {isVendorFurniture && (
          <Typography
            sx={{
              mt: 0.5,
              fontSize: 8,
              fontWeight: 700,
              color: "#8D713D",
            }}
          >
            VENDOR SUBMISSION
          </Typography>
        )}
      </TableCell>

      {/* Category */}
      <TableCell>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            maxWidth: "100%",
            px: 0.8,
            py: 0.7,
            borderRadius: "7px",
            bgcolor: "#F1EBDD",
            border: "1px solid #E9DFC9",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: 8, sm: 9 },
              fontWeight: 700,
              color: "#80652F",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
            }}
          >
            {categoryName}
          </Typography>
        </Box>
      </TableCell>

      {/* Rental Price */}
      <TableCell>
        <Typography
          sx={{
            fontSize: { xs: 11, sm: 13 },
            fontWeight: 900,
            color: "#17243D",
            whiteSpace: "nowrap",
          }}
        >
          ₹{item.pricePerDay}
        </Typography>

        <Typography
          sx={{
            fontSize: 8,
            color: "#A49B89",
            mt: 0.3,
          }}
        >
          Per day
        </Typography>
      </TableCell>

      {/* Stock */}
      <TableCell>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 30,
            height: 28,
            px: 0.5,
            borderRadius: "8px",
            bgcolor: "#F2F0E9",
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            {String(item.stock).padStart(2, "0")}
          </Typography>
        </Box>
      </TableCell>

      {/* Availability */}
      <TableCell>
        <Chip
          label={item.isAvailable ? "Available" : "Rented"}
          size="small"
          sx={{
            height: 25,
            minWidth: 0,
            borderRadius: "7px",
            fontSize: { xs: 8, sm: 9 },
            fontWeight: 800,
            backgroundColor: item.isAvailable ? "#E5F1E7" : "#F8EBD7",
            color: item.isAvailable ? "#347348" : "#A87922",
            border: "1px solid",
            borderColor: item.isAvailable ? "#CFE3D2" : "#EEDBB9",
            "& .MuiChip-label": {
              px: 0.8,
            },
          }}
        />
      </TableCell>

      {/* Approval Status */}
      <TableCell>
        <Box display="flex" alignItems="center" gap={0.4} flexWrap="wrap">
          {isVendorFurniture && onReview ? (
            <Select
              size="small"
              value={approvalStatus}
              onChange={(event) =>
                handleApprovalChange(
                  event.target.value as ApprovalStatus,
                )
              }
              sx={{
                width: "100%",
                maxWidth: 125,
                height: 30,
                borderRadius: "7px",
                fontSize: 9,
                fontWeight: 800,
                color: approvalColors.color,
                backgroundColor: approvalColors.background,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: approvalColors.border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: approvalColors.color,
                },
                "& .MuiSelect-select": {
                  py: 0.7,
                  px: 0.8,
                },
                "& .MuiSelect-icon": {
                  color: approvalColors.color,
                  fontSize: 16,
                },
              }}
            >
              <MenuItem value="pending" disabled>
                Pending
              </MenuItem>
              <MenuItem value="approved">
                Approved
              </MenuItem>
              <MenuItem value="rejected">
                Rejected
              </MenuItem>
            </Select>
          ) : (
            <Chip
              label={approvalStatus.toUpperCase()}
              size="small"
              sx={{
                height: 27,
                borderRadius: "7px",
                fontSize: 9,
                fontWeight: 800,
                backgroundColor: approvalColors.background,
                color: approvalColors.color,
                border: "1px solid",
                borderColor: approvalColors.border,
              }}
            />
          )}

          {approvalStatus === "rejected" && item.rejectionReason && (
            <Tooltip title={item.rejectionReason} arrow>
              <IconButton size="small">
                <FiInfo size={14} color="#C45C56" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </TableCell>

      {/* Actions */}
      <TableCell>
        <Box
          display="flex"
          alignItems="center"
          gap={0.5}
          flexWrap="wrap"
        >
          <Tooltip title="Edit Furniture">
            <IconButton
              size="small"
              onClick={() => onEdit(item)}
              sx={{
                width: { xs: 27, sm: 30 },
                height: { xs: 27, sm: 30 },
                color: "#9B7737",
                backgroundColor: "#F4EBD8",
                border: "1px solid #E9DAB8",
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#EAD8AE",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.2s ease",
              }}
            >
              <FiEdit2 size={13} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete Furniture">
            <IconButton
              size="small"
              onClick={() => onDelete(item)}
              sx={{
                width: { xs: 27, sm: 30 },
                height: { xs: 27, sm: 30 },
                color: "#C45C56",
                backgroundColor: "#FBECE9",
                border: "1px solid #F2D9D4",
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#F5D8D3",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.2s ease",
              }}
            >
              <FiTrash2 size={13} />
            </IconButton>
          </Tooltip>
        </Box>
      </TableCell>
    </TableRow>
  );
};

export default FurnitureRow;
