
import {
  Avatar,
  Box,
  Chip,
  IconButton,
  Switch,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import { FiEdit2, FiTrash2, FiEye } from "react-icons/fi";

import { getCategoryImageUrl } from "../../../services/helper/api-functions/admin/category.function";

import type { CategoryCardProps } from "../../../types/interface/Admin/category.interface";

const CategoryRow = ({
  item,
  handleEditMode,
  handleDelete,
  handleStatusChange,
}: CategoryCardProps) => {
  return (
    <TableRow
      hover
      sx={{
        transition: "all 0.2s ease",
        "& td": {
          borderColor: "#EEF0F4",
          py: { xs: 1.3, sm: 1.8 },
          px: { xs: 1.5, sm: 2.5 },
          verticalAlign: "middle",
        },
        "&:hover": {
          backgroundColor: "#FAFBFD",
        },
      }}
    >
      {/* Category Image */}
      <TableCell sx={{ width: 100 }}>
        <Avatar
          variant="rounded"
          src={getCategoryImageUrl(item.imageId)}
          alt={item.name}
          sx={{
            width: { xs: 45, sm: 58 },
            height: { xs: 45, sm: 58 },
            borderRadius: "10px",
            backgroundColor: "#F1F3F6",
            border: "1px solid #E9ECF1",
          }}
        />
      </TableCell>

      {/* Category Details */}
      <TableCell sx={{ minWidth: 170 }}>
        <Typography
          fontSize={{ xs: 12, sm: 13.5 }}
          fontWeight={700}
          color="#17243D"
          sx={{
            mb: 0.4,
            whiteSpace: "nowrap",
          }}
        >
          {item.name}
        </Typography>

        <Typography
          fontSize={{ xs: 10, sm: 11 }}
          color="#929BAC"
          sx={{
            fontWeight: 500,
            letterSpacing: "0.2px",
            whiteSpace: "nowrap",
          }}
        >
          ID: {item.$id}
        </Typography>
      </TableCell>

      {/* Description */}
      <TableCell sx={{ maxWidth: 300, minWidth: 200 }}>
        <Typography
          fontSize={{ xs: 11, sm: 12.5 }}
          color="#788397"
          sx={{
            lineHeight: 1.7,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            overflowWrap: "anywhere",
          }}
        >
          {item.description}
        </Typography>
      </TableCell>

      {/* Status and Switch */}
      <TableCell sx={{ minWidth: 175 }}>
        <Box
          display="flex"
          alignItems="center"
          gap={{ xs: 0.5, sm: 1 }}
          sx={{ whiteSpace: "nowrap" }}
        >
          <Chip
            label={item.isPublished ? "Active" : "Inactive"}
            size="small"
            sx={{
              height: 25,
              minWidth: 76,
              borderRadius: "6px",
              fontSize: 11,
              fontWeight: 700,
              backgroundColor: item.isPublished ? "#E8F5EC" : "#F1F2F4",
              color: item.isPublished ? "#27834A" : "#858C98",
            }}
          />

          <Tooltip
            title={item.isPublished ? "Unpublish Category" : "Publish Category"}
          >
            <Switch
              checked={item.isPublished}
              onChange={() => handleStatusChange(item)}
              size="small"
              sx={{
                width: 30,
                height: 18,
                padding: 0,

                "& .MuiSwitch-switchBase": {
                  padding: "2px",

                  "&.Mui-checked": {
                    transform: "translateX(12px)",
                    color: "#FFFFFF",

                    "& + .MuiSwitch-track": {
                      backgroundColor: "#B18C43",
                      opacity: 1,
                    },
                  },
                },

                "& .MuiSwitch-thumb": {
                  width: 14,
                  height: 14,
                  boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
                },

                "& .MuiSwitch-track": {
                  borderRadius: 20,
                  backgroundColor: "#C9CED6",
                  opacity: 1,
                },
              }}
            />
          </Tooltip>
        </Box>
      </TableCell>

      {/* Actions */}
      <TableCell sx={{ minWidth: 125 }}>
        <Box display="flex" alignItems="center" gap={0.7}>
          <Tooltip title="View">
            <IconButton
              size="small"
              disableRipple
              sx={{
                width: 32,
                height: 32,
                color: "#52647F",
                borderRadius: "8px",
                cursor: "default",
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
            >
              <FiEye size={16} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Edit Category">
            <IconButton
              size="small"
              onClick={() => handleEditMode(item)}
              sx={{
                width: 32,
                height: 32,
                color: "#B18C43",
                backgroundColor: "#FBF7EC",
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#F4EBD3",
                },
              }}
            >
              <FiEdit2 size={16} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete Category">
            <IconButton
              size="small"
              onClick={() => handleDelete(item)}
              sx={{
                width: 32,
                height: 32,
                color: "#D65B5B",
                backgroundColor: "#FFF1F1",
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#FFE1E1",
                },
              }}
            >
              <FiTrash2 size={16} />
            </IconButton>
          </Tooltip>
        </Box>
      </TableCell>
    </TableRow>
  );
};

export default CategoryRow;
