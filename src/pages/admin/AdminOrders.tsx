import {
  Box,
  Stack,
  Typography,
  Paper,
  Chip,
  TextField,
  InputAdornment,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
} from "@mui/material";


import {
  FiSearch,
  FiShoppingBag,
  FiActivity,
  FiClock,
  FiDollarSign,
  FiEye,
  FiEdit2,
  FiCalendar,
  FiPackage,
  FiTrendingUp,
  FiArrowUpRight,
} from "react-icons/fi";

const orders = [
  {
    id: "FR-1001",
    customer: "Rahul Sharma",
    furniture: "Modern Sofa",
    category: "Living Room",
    date: "18 Oct 2026",
    period: "3 Months",
    amount: "₹13,500",
    status: "Active",
  },
  {
    id: "FR-1002",
    customer: "Priya Das",
    furniture: "Queen Bed",
    category: "Bedroom",
    date: "17 Oct 2026",
    period: "6 Months",
    amount: "₹36,000",
    status: "Confirmed",
  },
  {
    id: "FR-1003",
    customer: "Amit Roy",
    furniture: "Dining Table",
    category: "Dining Room",
    date: "16 Oct 2026",
    period: "2 Months",
    amount: "₹6,400",
    status: "Pending",
  },
  {
    id: "FR-1004",
    customer: "Sneha Paul",
    furniture: "Study Desk",
    category: "Workspace",
    date: "15 Oct 2026",
    period: "1 Month",
    amount: "₹1,800",
    status: "Completed",
  },
  {
    id: "FR-1005",
    customer: "Arjun Sen",
    furniture: "Accent Chair",
    category: "Living Room",
    date: "14 Oct 2026",
    period: "3 Months",
    amount: "₹4,500",
    status: "Cancelled",
  },
];

const stats = [
  {
    title: "Total Orders",
    value: "248",
    note: "+12.8%",
    description: "from last month",
    icon: <FiShoppingBag size={21} />,
    color: "#5476C7",
    bg: "#EAF0FF",
  },
  {
    title: "Active Orders",
    value: "86",
    note: "+8.2%",
    description: "currently on rental",
    icon: <FiActivity size={21} />,
    color: "#26966D",
    bg: "#E5F5ED",
  },
  {
    title: "Pending Orders",
    value: "24",
    note: "Awaiting",
    description: "confirmation",
    icon: <FiClock size={21} />,
    color: "#C18A2B",
    bg: "#FFF3D9",
  },
  {
    title: "Total Revenue",
    value: "₹1,25,000",
    note: "+18.5%",
    description: "from last month",
    icon: <FiDollarSign size={21} />,
    color: "#A66CB2",
    bg: "#F4EAF6",
  },
];

const statusOverview = [
  {
    label: "Active",
    count: "86 Orders",
    value: 78,
    color: "#26966D",
  },
  {
    label: "Confirmed",
    count: "64 Orders",
    value: 62,
    color: "#5476C7",
  },
  {
    label: "Pending",
    count: "24 Orders",
    value: 35,
    color: "#D7A13C",
  },
  {
    label: "Completed",
    count: "58 Orders",
    value: 55,
    color: "#9479BC",
  },
];

const orderTabs = [
  { label: "All Orders", count: 248 },
  { label: "Active", count: 86 },
  { label: "Confirmed", count: 64 },
  { label: "Pending", count: 24 },
  { label: "Completed", count: 58 },
  { label: "Cancelled", count: 16 },
];

const statusStyle: Record<string, { color: string; bg: string }> = {
  Active: { color: "#16845B", bg: "#E5F5ED" },
  Confirmed: { color: "#4267C5", bg: "#EAF0FF" },
  Pending: { color: "#B7791F", bg: "#FFF3D9" },
  Completed: { color: "#16845B", bg: "#E5F5ED" },
  Cancelled: { color: "#D14343", bg: "#FCEAEA" },
};

const AdminOrders = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        minHeight: "100%",
        bgcolor: "#F5F6F9",
        p: { xs: 2, sm: 2.5, md: 3 },
        boxSizing: "border-box",
      }}
    >
      {/* Page Heading */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        gap={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Stack direction="row" alignItems="center" spacing={1.2}>
            <Box
              sx={{
                width: 5,
                height: 30,
                bgcolor: "#DDBE70",
                borderRadius: 5,
              }}
            />

            <Typography
              sx={{
                fontSize: { xs: 23, md: 28 },
                fontWeight: 800,
                color: "#17243D",
                letterSpacing: "-0.7px",
              }}
            >
              Order Management
            </Typography>
          </Stack>

          <Typography
            sx={{
              ml: 2,
              mt: 0.8,
              color: "#929AAA",
              fontSize: 13,
            }}
          >
            A complete overview of your furniture rental orders
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            px: 2,
            py: 1.2,
            bgcolor: "#FFFFFF",
            border: "1px solid #E9EAF0",
            borderRadius: "12px",
          }}
        >
          <FiCalendar color="#B58B39" size={17} />

          <Typography
            sx={{
              color: "#536078",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            October 2026
          </Typography>
        </Box>
      </Stack>

      {/* Statistics Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {stats.map((item, index) => (
          <Paper
            key={item.title}
            elevation={0}
            sx={{
              p: 2.3,
              borderRadius: "17px",
              border: "1px solid #EAECF1",
              bgcolor: "#FFFFFF",
              position: "relative",
              overflow: "hidden",
              transition: "all 0.25s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 12px 28px rgba(23,36,61,0.07)",
                borderColor: "#DDBE70",
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                width: 100,
                height: 100,
                borderRadius: "50%",
                bgcolor: item.bg,
                opacity: 0.45,
                right: -35,
                top: -40,
              }}
            />

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: "13px",
                  bgcolor: item.bg,
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </Box>

              <Typography
                sx={{
                  color: "#D5DAE3",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1,
                }}
              >
                0{index + 1}
              </Typography>
            </Stack>

            <Typography
              sx={{
                mt: 2.5,
                fontSize: 12,
                color: "#8992A3",
              }}
            >
              {item.title}
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: { xs: 23, sm: 25 },
                fontWeight: 800,
                color: "#17243D",
                letterSpacing: "-0.5px",
              }}
            >
              {item.value}
            </Typography>

            <Stack
              direction="row"
              alignItems="center"
              spacing={0.7}
              sx={{ mt: 1.5 }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  px: 0.8,
                  py: 0.4,
                  bgcolor: "#EFF7F2",
                  color: "#26966D",
                  borderRadius: "6px",
                }}
              >
                <FiTrendingUp size={11} />

                <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                  {item.note}
                </Typography>
              </Box>

              <Typography sx={{ fontSize: 10, color: "#A0A8B5" }}>
                {item.description}
              </Typography>
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* Order Status Overview */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 2.5 },
          borderRadius: "18px",
          border: "1px solid #EAECF1",
          bgcolor: "#FFFFFF",
          mb: 3,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={1}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 800,
                color: "#17243D",
              }}
            >
              Order Status Overview
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#929AAA",
                mt: 0.5,
              }}
            >
              Monitor your rental order distribution
            </Typography>
          </Box>

          <Chip
            label="Monthly Overview"
            size="small"
            sx={{
              bgcolor: "#FFF7E7",
              color: "#A87928",
              fontWeight: 700,
              fontSize: 10,
              borderRadius: "7px",
            }}
          />
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(4, minmax(0, 1fr))",
            },
            gap: { xs: 2.5, md: 3 },
          }}
        >
          {statusOverview.map((item) => (
            <Box key={item.label}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 1 }}
              >
                <Typography
                  sx={{
                    color: "#647087",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {item.label}
                </Typography>

                <Typography
                  sx={{
                    color: "#17243D",
                    fontSize: 12,
                    fontWeight: 800,
                  }}
                >
                  {item.count}
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={item.value}
                sx={{
                  height: 7,
                  borderRadius: 10,
                  bgcolor: "#F0F1F5",
                  "& .MuiLinearProgress-bar": {
                    bgcolor: item.color,
                    borderRadius: 10,
                  },
                }}
              />

              <Typography
                sx={{
                  textAlign: "right",
                  color: "#A0A8B5",
                  fontSize: 10,
                  mt: 0.7,
                }}
              >
                {item.value}% overview
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Orders Table Section */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: "18px",
          border: "1px solid #EAECF1",
          bgcolor: "#FFFFFF",
          overflow: "hidden",
        }}
      >
        {/* Table Heading */}
        <Box
          sx={{
            p: { xs: 2, sm: 2.5 },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
            gap: 2,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1.2}>
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: "#FFF5E1",
                color: "#B58B39",
                borderRadius: "11px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FiPackage size={19} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: "#17243D",
                }}
              >
                Recent Orders
              </Typography>

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#929AAA",
                  mt: 0.3,
                }}
              >
                Furniture rental order records
              </Typography>
            </Box>
          </Stack>

          <TextField
            size="small"
            placeholder="Search orders..."
            fullWidth
            slotProps={{
              input: {
                readOnly: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <FiSearch />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              width: { xs: "100%", md: 260 },
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                bgcolor: "#FAFBFD",
                fontSize: 13,
                "& fieldset": {
                  borderColor: "#ECEEF2",
                },
              },
            }}
          />
        </Box>

        {/* Order Status Tabs */}
        <Box
          sx={{
            px: { xs: 2, sm: 2.5 },
            py: 2,
            display: "flex",
            gap: 1.2,
            flexWrap: "wrap",
            borderTop: "1px solid #F0F1F4",
            borderBottom: "1px solid #F0F1F4",
          }}
        >
          {orderTabs.map((item, index) => (
            <Box
              key={item.label}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: 1.8,
                py: 1,
                borderRadius: "9px",
                cursor: "pointer",
                bgcolor: index === 0 ? "#17243D" : "#F7F8FA",
                color: index === 0 ? "#FFFFFF" : "#68748A",
                border: index === 0 ? "1px solid #17243D" : "1px solid #EAECF1",
                transition: "all 0.25s ease",
                "&:hover": {
                  bgcolor: index === 0 ? "#263B60" : "#FFF5E1",
                  color: index === 0 ? "#FFFFFF" : "#A87928",
                  borderColor: "#DDBE70",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px rgba(23,36,61,0.08)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>

              <Box
                sx={{
                  minWidth: 22,
                  height: 22,
                  px: 0.5,
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: index === 0 ? "rgba(255,255,255,0.15)" : "#E9ECF2",
                  color: index === 0 ? "#FFFFFF" : "#68748A",
                  fontSize: 10,
                  fontWeight: 800,
                }}
              >
                {item.count}
              </Box>
            </Box>
          ))}
        </Box>

        {/* Orders Table */}
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 950 }}>
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: "#F7F8FB",
                  "& th": {
                    color: "#7E899D",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 0.7,
                    py: 2,
                    whiteSpace: "nowrap",
                    borderBottom: "1px solid #EAECF1",
                  },
                }}
              >
                <TableCell>ORDER ID</TableCell>
                <TableCell>CUSTOMER</TableCell>
                <TableCell>FURNITURE</TableCell>
                <TableCell>ORDER DATE</TableCell>
                <TableCell>RENTAL PERIOD</TableCell>
                <TableCell>AMOUNT</TableCell>
                <TableCell>STATUS</TableCell>
                <TableCell align="center">ACTION</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => (
                <TableRow
                  key={order.id}
                  sx={{
                    transition: "all 0.2s ease",
                    "& td": {
                      py: 1.8,
                      borderBottom: "1px solid #F0F1F4",
                    },
                    "&:hover": {
                      bgcolor: "#FFFCF5",
                    },
                  }}
                >
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 800,
                        color: "#17243D",
                      }}
                    >
                      {order.id}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 10,
                        color: "#A0A8B5",
                        mt: 0.4,
                      }}
                    >
                      Rental Order
                    </Typography>
                  </TableCell>

                  {/* Customer Name Without Initials Circle */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#34415A",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.customer}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#34415A",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.furniture}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#A0A8B5",
                        fontSize: 10,
                        mt: 0.4,
                      }}
                    >
                      {order.category}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#647087",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.date}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      icon={<FiCalendar size={12} />}
                      label={order.period}
                      size="small"
                      sx={{
                        bgcolor: "#F4F5F8",
                        color: "#647087",
                        fontSize: 10,
                        fontWeight: 600,
                        borderRadius: "7px",
                        "& .MuiChip-icon": {
                          color: "#A58A55",
                          ml: 0.8,
                        },
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#17243D",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.amount}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={order.status}
                      size="small"
                      sx={{
                        bgcolor: statusStyle[order.status].bg,
                        color: statusStyle[order.status].color,
                        fontSize: 10,
                        fontWeight: 700,
                        borderRadius: "7px",
                        height: 25,
                      }}
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Stack
                      direction="row"
                      justifyContent="center"
                      spacing={0.7}
                    >
                      <IconButton
                        size="small"
                        disableRipple
                        sx={{
                          width: 31,
                          height: 31,
                          color: "#5476C7",
                          bgcolor: "#EDF2FF",
                          borderRadius: "8px",
                          transition: "all 0.2s",
                          "&:hover": {
                            bgcolor: "#5476C7",
                            color: "#FFFFFF",
                            transform: "translateY(-2px)",
                          },
                        }}
                      >
                        <FiEye size={14} />
                      </IconButton>

                      <IconButton
                        size="small"
                        disableRipple
                        sx={{
                          width: 31,
                          height: 31,
                          color: "#B58B39",
                          bgcolor: "#FFF5E1",
                          borderRadius: "8px",
                          transition: "all 0.2s",
                          "&:hover": {
                            bgcolor: "#B58B39",
                            color: "#FFFFFF",
                            transform: "translateY(-2px)",
                          },
                        }}
                      >
                        <FiEdit2 size={14} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Table Footer */}
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 1,
            bgcolor: "#FFFEFC",
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              color: "#929AAA",
            }}
          >
            Showing 5 sample orders
          </Typography>

          <Stack direction="row" alignItems="center" spacing={0.7}>
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 800,
                color: "#B58B39",
                letterSpacing: 1,
              }}
            >
              FURNIRENT
            </Typography>

            <Typography
              sx={{
                fontSize: 10,
                color: "#929AAA",
              }}
            >
              PREMIUM COLLECTION
            </Typography>

            <FiArrowUpRight color="#B58B39" size={14} />
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminOrders;
