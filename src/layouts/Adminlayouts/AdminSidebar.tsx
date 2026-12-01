
import {
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import {
  FiGrid,
  FiBox,
  FiTag,
  FiShoppingBag,
  FiUsers,
  FiStar,
  FiArrowLeft,
  FiLogOut,
  FiUserCheck,
  FiCreditCard,
  FiSettings,
} from "react-icons/fi";

import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  logoutUserThunk,
  handleOpenLogoutDialog,
  handleCloseLogoutDialog,
} from "../../store/slice/auth.slice";

interface AdminSidebarProps {
  drawerWidth: number;
  mobileOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin",
    icon: <FiGrid />,
  },
  {
    title: "Furniture",
    path: "/admin/furniture",
    icon: <FiBox />,
  },
  {
    title: "Category",
    path: "/admin/categories",
    icon: <FiTag />,
  },
  {
    title: "Orders",
    path: "/admin/orders",
    icon: <FiShoppingBag />,
  },
  {
    title: "Users",
    path: "/admin/users",
    icon: <FiUsers />,
  },
  {
    title: "Vendors",
    path: "/admin/vendors",
    icon: <FiUserCheck />,
  },
  {
    title: "Payments",
    path: "/admin/payments",
    icon: <FiCreditCard />,
  },
  {
    title: "Reviews",
    path: "/admin/reviews",
    icon: <FiStar />,
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: <FiSettings />,
  },
];

const AdminSidebar = ({
  drawerWidth,
  mobileOpen,
  onClose,
}: AdminSidebarProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { logoutDialog, isLoading } = useAppSelector(
    (state) => state.auth
  );

  // Open Logout Dialog
  const handleLogoutOpen = () => {
    onClose();
    dispatch(handleOpenLogoutDialog());
  };

  // Close Logout Dialog
  const handleLogoutClose = () => {
    dispatch(handleCloseLogoutDialog());
  };

  // Confirm Logout
  const handleConfirmLogout = async () => {
    try {
      const response = await dispatch(logoutUserThunk()).unwrap();

      if (response?.success) {
        dispatch(handleCloseLogoutDialog());

        toast.success("Admin Logout Successfully");

        navigate("/");
      } else {
        toast.error(response?.message || "Logout Failed");
      }
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Logout Failed"
      );
    }
  };

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", lg: "block" },
          width: drawerWidth,
          flexShrink: 0,

          "& .MuiDrawer-paper": {
            position: "fixed",
            top: 0,
            bottom: 0,
            left: 0,
            width: drawerWidth,
            height: "100dvh",
            minHeight: 0,
            boxSizing: "border-box",
            border: 0,
            overflow: "hidden",
            bgcolor: "#17243D",
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            bgcolor: "#17243D",
            color: "#FFFFFF",
            overflow: "hidden",
          }}
        >
          {/* LOGO */}
          <Box
            sx={{
              height: 88,
              minHeight: 88,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              px: 2.5,
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src="/furnirent-logo.png"
              alt="FurniRent Logo"
              sx={{
                width: "100%",
                maxWidth: 210,
                height: 64,
                objectFit: "contain",
              }}
            />
          </Box>

          {/* NAVIGATION */}
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              overflowY: "hidden",
              overflowX: "hidden",
              px: 2,
              py: 1.5,
              scrollbarWidth: "none",

              "&::-webkit-scrollbar": {
                display: "none",
                width: 0,
              },
            }}
          >
            <List
              disablePadding
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 0.3,
              }}
            >
              {menuItems.map((item) => (
                <ListItemButton
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  end={item.path === "/admin"}
                  sx={{
                    mb: 0,
                    minHeight: 40,
                    borderRadius: "10px",
                    px: 1.5,
                    color: "#C5CCDA",
                    transition: "all 0.25s ease",

                    "& .MuiListItemIcon-root": {
                      color: "inherit",
                      minWidth: 38,
                      fontSize: 17,
                    },

                    "& .MuiListItemText-primary": {
                      fontSize: 12.5,
                      fontWeight: 600,
                      fontFamily: "'Manrope', sans-serif",
                    },

                    "&.active": {
                      bgcolor: "#DDBE70",
                      color: "#17243D",
                      boxShadow:
                        "0 4px 12px rgba(221,190,112,0.16)",
                    },

                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.09)",
                      color: "#FFFFFF",
                      transform: "translateX(3px)",
                    },

                    "&.active:hover": {
                      bgcolor: "#E8CE88",
                      color: "#17243D",
                    },
                  }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>

                  <ListItemText primary={item.title} />
                </ListItemButton>
              ))}
            </List>
          </Box>

          {/* BOTTOM ACTIONS */}
          <Box
            sx={{
              mt: "auto",
              p: 1.75,
              pt: 1,
              flexShrink: 0,
            }}
          >
            <Divider
              sx={{
                mb: 1.25,
                borderColor: "rgba(255,255,255,0.12)",
              }}
            />

            {/* BACK TO WEBSITE */}
            <ListItemButton
              component={Link}
              to="/"
              sx={{
                minHeight: 40,
                borderRadius: "10px",
                px: 1.5,
                color: "#C5CCDA",

                "& .MuiListItemIcon-root": {
                  color: "inherit",
                  minWidth: 38,
                },

                "& .MuiListItemText-primary": {
                  fontSize: 12.5,
                  fontWeight: 600,
                  fontFamily: "'Manrope', sans-serif",
                },

                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.1)",
                  color: "#FFFFFF",
                },
              }}
            >
              <ListItemIcon>
                <FiArrowLeft />
              </ListItemIcon>

              <ListItemText primary="Back to Website" />
            </ListItemButton>

            {/* LOGOUT */}
            <ListItemButton
              onClick={handleLogoutOpen}
              sx={{
                mt: 0.5,
                borderRadius: "50px",
                color: "#F1B8B8",
                bgcolor: "rgba(255,255,255,0.08)",
                minHeight: 42,
                px: 2,
                transition: "all 0.3s ease",

                "& .MuiListItemIcon-root": {
                  color: "inherit",
                  minWidth: 38,
                },

                "& .MuiListItemText-primary": {
                  fontSize: 12.5,
                  fontWeight: 700,
                  fontFamily: "'Manrope', sans-serif",
                },

                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.14)",
                  color: "#FF8585",
                },
              }}
            >
              <ListItemIcon>
                <FiLogOut />
              </ListItemIcon>

              <ListItemText primary="Logout" />
            </ListItemButton>
          </Box>
        </Box>
      </Drawer>

      {/* MOBILE SIDEBAR */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", lg: "none" },

          "& .MuiDrawer-paper": {
            position: "fixed",
            top: 0,
            bottom: 0,
            width: drawerWidth,
            maxWidth: "85vw",
            height: "100dvh",
            minHeight: 0,
            boxSizing: "border-box",
            border: 0,
            overflow: "hidden",
            bgcolor: "#17243D",
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            bgcolor: "#17243D",
            color: "#FFFFFF",
            overflow: "hidden",
          }}
        >
          {/* LOGO */}
          <Box
            sx={{
              height: 88,
              minHeight: 88,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              px: 2.5,
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src="/furnirent-logo.png"
              alt="FurniRent Logo"
              sx={{
                width: "100%",
                maxWidth: 210,
                height: 64,
                objectFit: "contain",
              }}
            />
          </Box>

          {/* NAVIGATION */}
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              overflowY: "hidden",
              overflowX: "hidden",
              px: 2,
              py: 1.5,
              scrollbarWidth: "none",

              "&::-webkit-scrollbar": {
                display: "none",
                width: 0,
              },
            }}
          >
            <List
              disablePadding
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 0.3,
              }}
            >
              {menuItems.map((item) => (
                <ListItemButton
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  end={item.path === "/admin"}
                  onClick={onClose}
                  sx={{
                    mb: 0,
                    minHeight: 40,
                    borderRadius: "10px",
                    px: 1.5,
                    color: "#C5CCDA",
                    transition: "all 0.25s ease",

                    "& .MuiListItemIcon-root": {
                      color: "inherit",
                      minWidth: 38,
                      fontSize: 17,
                    },

                    "& .MuiListItemText-primary": {
                      fontSize: 12.5,
                      fontWeight: 600,
                      fontFamily: "'Manrope', sans-serif",
                    },

                    "&.active": {
                      bgcolor: "#DDBE70",
                      color: "#17243D",
                      boxShadow:
                        "0 4px 12px rgba(221,190,112,0.16)",
                    },

                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.09)",
                      color: "#FFFFFF",
                      transform: "translateX(3px)",
                    },

                    "&.active:hover": {
                      bgcolor: "#E8CE88",
                      color: "#17243D",
                    },
                  }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>

                  <ListItemText primary={item.title} />
                </ListItemButton>
              ))}
            </List>
          </Box>

          {/* BOTTOM ACTIONS */}
          <Box
            sx={{
              mt: "auto",
              p: 1.75,
              pt: 1,
              flexShrink: 0,
            }}
          >
            <Divider
              sx={{
                mb: 1.25,
                borderColor: "rgba(255,255,255,0.12)",
              }}
            />

            {/* BACK TO WEBSITE */}
            <ListItemButton
              component={Link}
              to="/"
              onClick={onClose}
              sx={{
                minHeight: 40,
                borderRadius: "10px",
                px: 1.5,
                color: "#C5CCDA",

                "& .MuiListItemIcon-root": {
                  color: "inherit",
                  minWidth: 38,
                },

                "& .MuiListItemText-primary": {
                  fontSize: 12.5,
                  fontWeight: 600,
                  fontFamily: "'Manrope', sans-serif",
                },

                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.1)",
                  color: "#FFFFFF",
                },
              }}
            >
              <ListItemIcon>
                <FiArrowLeft />
              </ListItemIcon>

              <ListItemText primary="Back to Website" />
            </ListItemButton>

            {/* LOGOUT */}
            <ListItemButton
              onClick={handleLogoutOpen}
              sx={{
                mt: 0.5,
                borderRadius: "50px",
                color: "#F1B8B8",
                bgcolor: "rgba(255,255,255,0.08)",
                minHeight: 42,
                px: 2,
                transition: "all 0.3s ease",

                "& .MuiListItemIcon-root": {
                  color: "inherit",
                  minWidth: 38,
                },

                "& .MuiListItemText-primary": {
                  fontSize: 12.5,
                  fontWeight: 700,
                  fontFamily: "'Manrope', sans-serif",
                },

                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.14)",
                  color: "#FF8585",
                },
              }}
            >
              <ListItemIcon>
                <FiLogOut />
              </ListItemIcon>

              <ListItemText primary="Logout" />
            </ListItemButton>
          </Box>
        </Box>
      </Drawer>

      {/* LOGOUT CONFIRMATION DIALOG */}
      <Dialog
        open={logoutDialog}
        onClose={handleLogoutClose}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: {
              width: "calc(100% - 32px)",
              maxWidth: 380,
              m: { xs: 2, sm: 3 },
              borderRadius: { xs: "16px", sm: "20px" },
              p: { xs: 1, sm: 1.5 },
              boxSizing: "border-box",
            },
          },
        }}
      >
        <DialogContent
          sx={{
            textAlign: "center",
            px: { xs: 2, sm: 3 },
            pt: { xs: 2.5, sm: 3 },
            pb: 2,
          }}
        >
          <Box
            sx={{
              width: { xs: 56, sm: 65 },
              height: { xs: 56, sm: 65 },
              borderRadius: "50%",
              bgcolor: "#FFF1F1",
              color: "#D14343",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <FiLogOut size={26} />
          </Box>

          <DialogTitle
            sx={{
              p: 0,
              fontSize: { xs: 18, sm: 20 },
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            Logout Confirmation
          </DialogTitle>

          <Typography
            sx={{
              mt: 1,
              fontSize: { xs: 12, sm: 13 },
              color: "#858B98",
              lineHeight: 1.7,
              maxWidth: 280,
              mx: "auto",
            }}
          >
            Are you sure you want to logout from your admin account?
          </Typography>
        </DialogContent>

        <DialogActions
          sx={{
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 1.5,
            px: { xs: 2, sm: 3 },
            pb: { xs: 2, sm: 2.5 },
          }}
        >
          <Button
            onClick={handleLogoutClose}
            variant="outlined"
            disabled={isLoading}
            sx={{
              minWidth: { xs: 105, sm: 115 },
              borderRadius: "10px",
              px: 2,
              py: 1,
              borderColor: "#DDE1E8",
              color: "#17243D",
              fontSize: 13,
              fontWeight: 600,
              textTransform: "none",

              "&:hover": {
                borderColor: "#17243D",
                bgcolor: "#F5F6F9",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={handleConfirmLogout}
            variant="contained"
            disabled={isLoading}
            sx={{
              minWidth: { xs: 115, sm: 125 },
              borderRadius: "10px",
              px: 2,
              py: 1,
              bgcolor: "#D14343",
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "none",

              "&:hover": {
                bgcolor: "#B83232",
                boxShadow: "none",
              },
            }}
          >
            {isLoading ? "Logging out..." : "Yes, Logout"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AdminSidebar;
