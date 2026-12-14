
import { useEffect, useMemo } from "react";

import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import {
  FiPlus,
  FiRotateCcw,
} from "react-icons/fi";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getAllOrdersThunk,
  createOrderThunk,
  setSelectedOrder,
  setDetailsOpen,
  setPage,
  setRowsPerPage,
  setCreateRowOpen,
} from "../../store/slice/user/order.slice";

import type {
  CreateOrderPayload,
  OrderWithItems,
} from "../../types/interface/User/Order.interface";

import OrdersHeader from "../../components/Admin/Orders/OrdersHeader";
import OrdersStats from "../../components/Admin/Orders/OrdersStats";
import OrdersInsights from "../../components/Admin/Orders/OrdersInsights";
import OrdersFilter from "../../components/Admin/Orders/OrdersFilter";
import OrdersTable from "../../components/Admin/Orders/OrdersTable";
import OrderDetailsDialog from "../../components/Admin/Orders/OrderDetailsDialog";

const AdminOrders = () => {
  const dispatch = useAppDispatch();

  const {
    orders,
    isLoading,
    isError,
    total,
    searchTerm,
    activeStatus,
    selectedOrder,
    detailsOpen,
    page,
    rowsPerPage,
    createRowOpen,
    isSubmitting,
  } = useAppSelector((state) => state.order);


  useEffect(() => {
    dispatch(
      getAllOrdersThunk({
        page: page + 1,
        limit: rowsPerPage,
      })
    );
  }, [dispatch, page, rowsPerPage]);

 
 const filteredOrders = useMemo(() => {
  return orders.filter((order) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      order.$id?.toLowerCase().includes(search) ||
      order.userName?.toLowerCase().includes(search) ||
      order.deliveryAddress?.toLowerCase().includes(search) ||
      order.items?.some((item) =>
        item.furnitureName?.toLowerCase().includes(search)
      );

    const status = order.orderStatus?.toLowerCase();
    const paymentStatus = order.paymentStatus?.toLowerCase();

    let matchesStatus = true;

    if (activeStatus !== "All Orders" && activeStatus !== "All") {
      if (activeStatus === "Completed") {
        matchesStatus =
          status === "fulfilled" || status === "completed";
      } else {
        matchesStatus =
          status === activeStatus.toLowerCase() ||
          paymentStatus === activeStatus.toLowerCase();
      }
    }

    return matchesSearch && matchesStatus;
  });
}, [orders, searchTerm, activeStatus]);

 
  const handleViewOrder = (order: OrderWithItems) => {
    dispatch(setSelectedOrder(order));
    dispatch(setDetailsOpen(true));
  };

  const handleCreateOrder = async (payload: CreateOrderPayload) => {
    try {
      await dispatch(createOrderThunk(payload)).unwrap();

      toast.success("Order created successfully");

      dispatch(setCreateRowOpen(false));
      dispatch(setPage(0));

      await dispatch(
        getAllOrdersThunk({
          page: 1,
          limit: rowsPerPage,
        })
      ).unwrap();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to create order"
      );
    }
  };

 
  const handleRefresh = () => {
    dispatch(
      getAllOrdersThunk({
        page: page + 1,
        limit: rowsPerPage,
      })
    );
  };

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        pb: 4,
      }}
    >
      <OrdersHeader />

      {/* Statistics */}
      <Box sx={{ mt: 3 }}>
        <OrdersStats />
      </Box>

      {/* Insights */}
      <Box sx={{ mt: 3 }}>
        <OrdersInsights />
      </Box>

      {/* Orders section */}
      <Box
        sx={{
          mt: 4,
          p: { xs: 2, sm: 2.5, md: 3 },
          borderRadius: 3,
          bgcolor: "#FFFFFF",
          border: "1px solid #E8EAF0",
          minWidth: 0,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: 19, md: 22 },
                fontWeight: 800,
                color: "#17243D",
              }}
            >
              Order Management
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 13,
                color: "#8490A3",
              }}
            >
              Manage and monitor customer rental orders.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Button
              onClick={handleRefresh}
              startIcon={<FiRotateCcw />}
              variant="outlined"
              sx={{
                borderColor: "#DCE1E9",
                color: "#17243D",
                textTransform: "none",
                borderRadius: 2,
              }}
            >
              Refresh
            </Button>

            <Button
              onClick={() =>
                dispatch(setCreateRowOpen(!createRowOpen))
              }
              startIcon={<FiPlus />}
              variant="contained"
              sx={{
                bgcolor: "#17243D",
                color: "#FFFFFF",
                textTransform: "none",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: "#263B60",
                },
              }}
            >
              Create Order
            </Button>
          </Stack>
        </Stack>

        {/* Filters */}
       <OrdersFilter />

        {/* Loading / Error */}
        {isError && (
          <Chip
            color="error"
            label="Unable to load orders"
            sx={{ mt: 2 }}
          />
        )}

        {/* Orders table */}
        <Box sx={{ mt: 3, minWidth: 0 }}>
          <OrdersTable
            orders={filteredOrders}
            isLoading={isLoading}
            page={page}
            rowsPerPage={rowsPerPage}
            total={total}
            createRowOpen={createRowOpen}
            isSubmitting={isSubmitting}
            onPageChange={(value) => dispatch(setPage(value))}
            onRowsPerPageChange={(value) =>
              dispatch(setRowsPerPage(value))
            }
            onViewOrder={handleViewOrder}
            onCreateOrder={handleCreateOrder}
            onCancelCreate={() => dispatch(setCreateRowOpen(false))}
          />
        </Box>
      </Box>

      {/* Order details */}
      <OrderDetailsDialog
        open={detailsOpen}
        order={selectedOrder}
        onClose={() => dispatch(setDetailsOpen(false))}
      />
    </Box>
  );
};

export default AdminOrders;
