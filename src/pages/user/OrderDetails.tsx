
import { useEffect, useMemo, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  FiArrowLeft,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiMapPin,
  FiPackage,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getUserOrdersThunk } from "../../store/slice/user/order.slice";
import { getProductImageUrl } from "../../services/helper/api-functions/user/product.function";

const NAVY = "#17243D";
const GOLD = "#B18C43";
const LIGHT_GOLD = "#F7F1E4";
const MUTED = "#8791A0";
const FALLBACK_IMAGE = "/furnirent-logo.png";

const formatDate = (date: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const InfoCard = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <Paper
    elevation={0}
    sx={{
      p: 2.2,
      border: "1px solid #EDF0F3",
      borderRadius: 3,
      display: "flex",
      alignItems: "center",
      gap: 1.5,
      minWidth: 0,
      bgcolor: "#fff",
      transition: "all .25s ease",
      "&:hover": {
        borderColor: GOLD,
        transform: "translateY(-3px)",
        boxShadow: "0 8px 24px rgba(23,36,61,.06)",
      },
    }}
  >
    <Box
      sx={{
        width: 43,
        height: 43,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        bgcolor: LIGHT_GOLD,
        color: GOLD,
        borderRadius: 2.5,
        fontSize: 20,
      }}
    >
      {icon}
    </Box>

    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ color: MUTED, fontSize: 11, mb: 0.5 }}>
        {label}
      </Typography>

      <Typography
        sx={{
          color: NAVY,
          fontSize: 13,
          fontWeight: 700,
          overflowWrap: "anywhere",
        }}
      >
        {value}
      </Typography>
    </Box>
  </Paper>
);

const SectionHeading = ({
  eyebrow,
  title,
  count,
}: {
  eyebrow: string;
  title: string;
  count?: string;
}) => (
  <Stack
    direction="row"
    alignItems="center"
    justifyContent="space-between"
    gap={2}
    mb={3}
  >
    <Box>
      <Typography
        sx={{
          color: GOLD,
          fontSize: 10,
          fontWeight: 800,
          letterSpacing: 2,
          mb: 0.7,
        }}
      >
        {eyebrow}
      </Typography>

      <Typography
        sx={{
          color: NAVY,
          fontSize: { xs: 19, sm: 22 },
          fontWeight: 800,
        }}
      >
        {title}
      </Typography>
    </Box>

    {count && (
      <Chip
        label={count}
        sx={{
          bgcolor: LIGHT_GOLD,
          color: GOLD,
          fontWeight: 700,
          borderRadius: 2,
        }}
      />
    )}
  </Stack>
);

const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const userId = user?.$id ?? "";

  const userOrders = useAppSelector((state) => state.order.userOrders);
  const loading = useAppSelector((state) => state.order.isLoading);
  const isError = useAppSelector((state) => state.order.isError);

  const hasFetchedRef = useRef(false);
  const toastShownRef = useRef("");

  useEffect(() => {
    if (!userId) return;

    hasFetchedRef.current = true;
    dispatch(getUserOrdersThunk(userId));
  }, [dispatch, userId]);

  const order = useMemo(
    () => userOrders.find((item) => item.$id === id),
    [userOrders, id],
  );

  useEffect(() => {
    if (!hasFetchedRef.current || loading || isError || order) return;
    if (!id || !userId) return;
    if (userOrders.length === 0) return;

    const toastKey = `${userId}-${id}`;

    if (toastShownRef.current !== toastKey) {
      toastShownRef.current = toastKey;
      toast.error("Order details not found.");
    }
  }, [loading, isError, order, id, userId, userOrders]);

  useEffect(() => {
    toastShownRef.current = "";
  }, [id]);

  if (!userId || (loading && !order)) {
    return (
      <Box
        sx={{
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 2,
          bgcolor: "#F7F8FA",
        }}
      >
        <CircularProgress sx={{ color: GOLD }} />

        <Typography color="text.secondary">
          Loading your order details...
        </Typography>
      </Box>
    );
  }

  if (isError && !order) {
    return (
      <Box
        sx={{
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 2,
          textAlign: "center",
          px: 2,
          bgcolor: "#F7F8FA",
        }}
      >
        <FiPackage size={48} color={GOLD} />

        <Typography variant="h5" fontWeight={800} color={NAVY}>
          Unable to Load Order
        </Typography>

        <Typography color="text.secondary">{isError}</Typography>

        <Button
          variant="contained"
          onClick={() => dispatch(getUserOrdersThunk(userId))}
          sx={{
            bgcolor: NAVY,
            borderRadius: 2,
            px: 3,
            "&:hover": { bgcolor: GOLD },
          }}
        >
          Try Again
        </Button>
      </Box>
    );
  }

  if (!order) {
    return (
      <Box
        sx={{
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 2,
          textAlign: "center",
          px: 2,
          bgcolor: "#F7F8FA",
        }}
      >
        <FiPackage size={48} color={GOLD} />

        <Typography variant="h5" fontWeight={800} color={NAVY}>
          Order Not Found
        </Typography>

        <Typography color="text.secondary">
          We couldn't find the order you're looking for.
        </Typography>

        <Button
          variant="contained"
          startIcon={<FiArrowLeft />}
          onClick={() => navigate("/orders")}
          sx={{
            bgcolor: NAVY,
            borderRadius: 2,
            px: 3,
            "&:hover": { bgcolor: GOLD },
          }}
        >
          Back to My Orders
        </Button>
      </Box>
    );
  }

  const items = order.items ?? [];

  const subtotal = items.reduce(
    (total, item) => total + Number(item.subtotal || 0),
    0,
  );

  const deliveryCharge = Math.max(0, Number(order.totalAmount || 0) - subtotal);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F7F8FA",
        py: { xs: 3, md: 5 },
        px: { xs: 1.5, sm: 3 },
      }}
    >
      <Box sx={{ maxWidth: 1100, mx: "auto" }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
        >
          <Button
            onClick={() => navigate("/orders")}
            startIcon={<FiArrowLeft />}
            sx={{
              color: NAVY,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": { bgcolor: LIGHT_GOLD },
            }}
          >
            Back to Orders
          </Button>

          <Typography
            sx={{
              color: MUTED,
              fontSize: 12,
              display: { xs: "none", sm: "block" },
            }}
          >
            My Account / My Orders / Order Details
          </Typography>
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={2}
          my={4}
        >
          <Box>
            <Typography
              sx={{
                color: GOLD,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 2,
                mb: 1,
              }}
            >
              BOOKING SUMMARY
            </Typography>

            <Typography
              sx={{
                color: NAVY,
                fontWeight: 900,
                fontSize: { xs: 28, sm: 36 },
              }}
            >
              Order Details
            </Typography>

            <Typography color="text.secondary" mt={1} fontSize={14}>
              Review your furniture booking and rental information.
            </Typography>
          </Box>

          <Chip
            icon={<FiCheckCircle />}
            label={order.orderStatus || "Processing"}
            sx={{
              bgcolor: "#EAF6EF",
              color: "#25804D",
              fontWeight: 800,
              px: 1,
              height: 38,
              textTransform: "capitalize",
              "& .MuiChip-icon": { color: "#25804D" },
            }}
          />
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          <InfoCard icon={<FiPackage />} label="Order ID" value={order.$id} />

          <InfoCard
            icon={<FiCalendar />}
            label="Order Date"
            value={formatDate(order.orderDate)}
          />

          <InfoCard
            icon={<FiClock />}
            label="Payment Status"
            value={order.paymentStatus || "Pending"}
          />

          <InfoCard
            icon={<FiShoppingBag />}
            label="Payment Method"
            value={order.paymentMethod || "N/A"}
          />
        </Box>

        <Paper
          elevation={0}
          sx={{
            mt: 3,
            p: { xs: 2, sm: 3 },
            borderRadius: 4,
            border: "1px solid #EDF0F3",
          }}
        >
          <SectionHeading
            eyebrow="YOUR SELECTION"
            title="Booked Furniture"
            count={`${items.length} ${items.length === 1 ? "Item" : "Items"}`}
          />

          {items.length === 0 ? (
            <Box
              sx={{
                py: 5,
                textAlign: "center",
                color: MUTED,
                bgcolor: "#F8F9FB",
                borderRadius: 3,
              }}
            >
              <FiPackage size={32} />
              <Typography mt={1}>
                No furniture items found for this order.
              </Typography>
            </Box>
          ) : (
            <Stack spacing={2}>
              {items.map((item) => {
                const imageUrl = item.furnitureImage
                  ? getProductImageUrl(item.furnitureImage)
                  : "";

                return (
                  <Paper
                    key={item.$id}
                    elevation={0}
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                      gap: 2.5,
                      p: 2,
                      border: "1px solid #EDF0F3",
                      borderRadius: 3,
                      transition: "all .25s ease",
                      "&:hover": {
                        borderColor: GOLD,
                        boxShadow: "0 8px 25px rgba(23,36,61,.06)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: "100%", sm: 145 },
                        height: { xs: 190, sm: 135 },
                        flexShrink: 0,
                        borderRadius: 2.5,
                        overflow: "hidden",
                        bgcolor: "#F1F2F4",
                      }}
                    >
                      <Box
                        component="img"
                        src={imageUrl || FALLBACK_IMAGE}
                        alt={item.furnitureName}
                        onError={(event) => {
                          const image = event.currentTarget;

                          if (image.src.endsWith(FALLBACK_IMAGE)) return;

                          image.src = FALLBACK_IMAGE;
                        }}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        alignItems={{ xs: "flex-start", sm: "center" }}
                        gap={1}
                      >
                        <Typography
                          sx={{
                            fontSize: 18,
                            fontWeight: 800,
                            color: NAVY,
                          }}
                        >
                          {item.furnitureName}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 19,
                            fontWeight: 900,
                            color: GOLD,
                          }}
                        >
                          {formatCurrency(item.subtotal)}
                        </Typography>
                      </Stack>

                      <Stack direction="row" flexWrap="wrap" gap={2} mt={2}>
                        <Typography fontSize={12} color={MUTED}>
                          Quantity:{" "}
                          <strong style={{ color: NAVY }}>
                            {item.quantity}
                          </strong>
                        </Typography>

                        <Typography fontSize={12} color={MUTED}>
                          {formatCurrency(item.pricePerDay)} / day
                        </Typography>

                        <Typography fontSize={12} color={MUTED}>
                          {item.totalDays} Rental Days
                        </Typography>
                      </Stack>

                      <Box
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: { xs: 1.5, sm: 3 },
                          mt: 2.5,
                        }}
                      >
                        <Stack direction="row" alignItems="center" gap={1}>
                          <FiCalendar color={GOLD} />

                          <Typography fontSize={12} color={MUTED}>
                            Start:{" "}
                            <strong style={{ color: NAVY }}>
                              {formatDate(item.rentalStartDate)}
                            </strong>
                          </Typography>
                        </Stack>

                        <Stack direction="row" alignItems="center" gap={1}>
                          <FiCalendar color={GOLD} />

                          <Typography fontSize={12} color={MUTED}>
                            End:{" "}
                            <strong style={{ color: NAVY }}>
                              {formatDate(item.rentalEndDate)}
                            </strong>
                          </Typography>
                        </Stack>
                      </Box>
                    </Box>
                  </Paper>
                );
              })}
            </Stack>
          )}
        </Paper>

        <Paper
          elevation={0}
          sx={{
            mt: 3,
            p: { xs: 2, sm: 3 },
            borderRadius: 4,
            border: "1px solid #EDF0F3",
          }}
        >
          <SectionHeading
            eyebrow="DELIVERY INFORMATION"
            title="Delivery Details"
          />

          <Stack spacing={2}>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "#F8F9FB",
                borderRadius: 3,
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2,
                  bgcolor: LIGHT_GOLD,
                  color: GOLD,
                  fontSize: 20,
                }}
              >
                <FiMapPin />
              </Box>

              <Box>
                <Typography fontWeight={800} color={NAVY} fontSize={14}>
                  Delivery Address
                </Typography>

                <Typography color="text.secondary" fontSize={13} mt={0.5}>
                  {order.deliveryAddress || "Address not available"}
                </Typography>
              </Box>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "#F8F9FB",
                borderRadius: 3,
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2,
                  bgcolor: LIGHT_GOLD,
                  color: GOLD,
                  fontSize: 20,
                }}
              >
                <FiUser />
              </Box>

              <Box>
                <Typography fontWeight={800} color={NAVY} fontSize={14}>
                  Customer Name
                </Typography>

                <Typography color="text.secondary" fontSize={13} mt={0.5}>
                  {order.userName || "N/A"}
                </Typography>
              </Box>
            </Paper>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mt: 3,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              width: { xs: "100%", md: 430 },
              p: { xs: 2.5, sm: 3 },
              borderRadius: 4,
              border: "1px solid #EEE5D4",
              background: "linear-gradient(145deg, #FFFFFF, #FFFCF6)",
            }}
          >
            <Typography
              sx={{
                color: GOLD,
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              PAYMENT OVERVIEW
            </Typography>

            <Typography
              sx={{
                color: NAVY,
                fontSize: 22,
                fontWeight: 900,
                mt: 1,
                mb: 3,
              }}
            >
              Price Summary
            </Typography>

            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between">
                <Typography fontSize={13} color={MUTED}>
                  Furniture Subtotal
                </Typography>

                <Typography fontSize={13} fontWeight={700} color={NAVY}>
                  {formatCurrency(subtotal)}
                </Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography fontSize={13} color={MUTED}>
                  Delivery Charge
                </Typography>

                <Typography fontSize={13} fontWeight={700} color={NAVY}>
                  {formatCurrency(deliveryCharge)}
                </Typography>
              </Stack>

              <Box sx={{ borderTop: "1px dashed #D8DCE2", my: 1 }} />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography fontWeight={800} color={NAVY}>
                  Total Amount
                </Typography>

                <Typography
                  sx={{
                    color: GOLD,
                    fontSize: 23,
                    fontWeight: 900,
                  }}
                >
                  {formatCurrency(order.totalAmount)}
                </Typography>
              </Stack>
            </Stack>

            <Typography
              sx={{
                mt: 2.5,
                fontSize: 11,
                color: MUTED,
                textAlign: "center",
              }}
            >
              Thank you for choosing FurniRent.
            </Typography>
          </Paper>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Button
            component={Link}
            to="/orders"
            startIcon={<FiArrowLeft />}
            sx={{
              color: NAVY,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                bgcolor: LIGHT_GOLD,
              },
            }}
          >
            Back to My Orders
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default OrderDetails;
