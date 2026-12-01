
import { useMemo, useState, type ChangeEvent } from "react";

import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiPackage,
  FiGrid,
  FiLayers,
  FiImage,
  FiChevronRight,
  FiTrendingUp,
  FiBox,
  FiShoppingBag,
} from "react-icons/fi";

interface FurnitureItem {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Available" | "Rented" | "Out of Stock";
  image: string;
}

const initialFurniture: FurnitureItem[] = [
  {
    id: 1,
    name: "Monaco Velvet Sofa",
    category: "Living Room",
    price: 4500,
    stock: 8,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
  },
  {
    id: 2,
    name: "Nordic King Bed",
    category: "Bedroom",
    price: 6000,
    stock: 4,
    status: "Rented",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
  },
  {
    id: 3,
    name: "Arden Dining Table",
    category: "Dining Room",
    price: 3200,
    stock: 6,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500",
  },
  {
    id: 4,
    name: "Studio Work Desk",
    category: "Workspace",
    price: 1800,
    stock: 0,
    status: "Out of Stock",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500",
  },
  {
    id: 5,
    name: "Aurelia Accent Chair",
    category: "Living Room",
    price: 1500,
    stock: 10,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=500",
  },
];

const categories = [
  "All",
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Workspace",
  "Outdoor",
];

const fields = [
  {
    name: "name",
    label: "Furniture Name",
    placeholder: "e.g. Monaco Velvet Sofa",
    type: "text",
  },
  {
    name: "category",
    label: "Category",
    placeholder: "Select category",
    type: "select",
  },
  {
    name: "price",
    label: "Monthly Rental Price",
    placeholder: "Enter price",
    type: "number",
  },
  {
    name: "stock",
    label: "Stock Quantity",
    placeholder: "Enter quantity",
    type: "number",
  },
] as const;

const initialForm = {
  name: "",
  category: "",
  price: "",
  stock: "",
};

const AdminFurniture = () => {
  const [furniture, setFurniture] =
    useState<FurnitureItem[]>(initialFurniture);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openForm, setOpenForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(initialForm);
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const filteredFurniture = useMemo(() => {
    return furniture.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [furniture, search, activeCategory]);

  const available = furniture.filter(
    (item) => item.status === "Available",
  ).length;

  const rented = furniture.filter(
    (item) => item.status === "Rented",
  ).length;

  const totalStock = furniture.reduce(
    (total, item) => total + item.stock,
    0,
  );

  const openAdd = () => {
    setEditingId(null);
    setFormData(initialForm);
    setImage("");
    setError("");
    setOpenForm(true);
  };

  const openEdit = (item: FurnitureItem) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      category: item.category,
      price: String(item.price),
      stock: String(item.stock),
    });
    setImage(item.image);
    setError("");
    setOpenForm(true);
  };

  const closeForm = () => {
    setOpenForm(false);
    setEditingId(null);
    setFormData(initialForm);
    setImage("");
    setError("");
  };

  const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setImage(URL.createObjectURL(file));
    setError("");
  };

  const handleSubmit = () => {
    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.price ||
      Number(formData.price) <= 0 ||
      formData.stock === "" ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0 ||
      !image
    ) {
      setError("Please complete all fields and upload an image.");
      return;
    }

    const status: FurnitureItem["status"] =
      Number(formData.stock) === 0
        ? "Out of Stock"
        : "Available";

    if (editingId !== null) {
      setFurniture((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: formData.name,
                category: formData.category,
                price: Number(formData.price),
                stock: Number(formData.stock),
                status:
                  item.status === "Rented" && Number(formData.stock) > 0
                    ? "Rented"
                    : status,
                image,
              }
            : item,
        ),
      );
    } else {
      setFurniture((previous) => [
        {
          id: Date.now(),
          name: formData.name,
          category: formData.category,
          price: Number(formData.price),
          stock: Number(formData.stock),
          status,
          image,
        },
        ...previous,
      ]);
    }

    closeForm();
  };

  const handleDelete = (id: number) => {
    setFurniture((previous) =>
      previous.filter((item) => item.id !== id),
    );
  };

  const statusStyle = (status: FurnitureItem["status"]) => {
    if (status === "Available") {
      return {
        color: "#287B59",
        bg: "#E8F5EC",
        dot: "#39A879",
      };
    }

    if (status === "Rented") {
      return {
        color: "#A77A27",
        bg: "#FFF3DA",
        dot: "#D7A442",
      };
    }

    return {
      color: "#B34B4B",
      bg: "#FCECEC",
      dot: "#D96B6B",
    };
  };

  return (
    <Box
      sx={{
        minHeight: "100%",
        bgcolor: "#F5F6F8",
        p: { xs: 2, sm: 2.5, md: 3.5 },
        overflow: "hidden",
      }}
    >
      {/* PAGE HEADING */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography
              sx={{
                color: "#17243D",
                fontSize: { xs: 23, sm: 29 },
                fontWeight: 900,
                letterSpacing: "-1px",
              }}
            >
              Furniture Studio
            </Typography>

            <Chip
              label="COLLECTION"
              size="small"
              sx={{
                bgcolor: "#F2E7CB",
                color: "#94702F",
                fontSize: 9,
                fontWeight: 800,
                borderRadius: "5px",
                letterSpacing: 0.7,
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.7,
              mt: 0.7,
            }}
          >
            <Typography sx={{ color: "#A17B30", fontSize: 11 }}>
              FurniRent
            </Typography>
            <FiChevronRight size={12} color="#B5BBC5" />
            <Typography sx={{ color: "#8991A0", fontSize: 11 }}>
              Furniture Management
            </Typography>
          </Box>
        </Box>

        <Button
          onClick={openAdd}
          startIcon={<FiPlus size={17} />}
          sx={{
            px: 2.6,
            py: 1.3,
            borderRadius: "10px",
            bgcolor: "#17243D",
            color: "#FFFFFF",
            textTransform: "none",
            fontSize: 13,
            fontWeight: 800,
            boxShadow: "0 7px 18px rgba(23,36,61,0.16)",
            "&:hover": {
              bgcolor: "#B58B39",
              color: "#17243D",
            },
          }}
        >
          Add New Furniture
        </Button>
      </Box>

      {/* LUXURY HERO */}
      <Paper
        elevation={0}
        sx={{
          position: "relative",
          overflow: "hidden",
          minHeight: { xs: 215, md: 235 },
          mb: 3,
          borderRadius: "18px",
          bgcolor: "#17243D",
          background:
            "linear-gradient(110deg, #17243D 0%, #243854 58%, #354B65 100%)",
          color: "#FFFFFF",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            right: { xs: -80, md: 90 },
            top: -120,
            width: 360,
            height: 360,
            border: "1px solid rgba(221,190,112,0.25)",
            borderRadius: "50%",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            right: { xs: -35, md: 135 },
            top: -70,
            width: 250,
            height: 250,
            border: "1px solid rgba(221,190,112,0.25)",
            borderRadius: "50%",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            right: { xs: 10, md: 180 },
            bottom: -85,
            width: 190,
            height: 190,
            border: "1px solid rgba(221,190,112,0.2)",
            borderRadius: "50%",
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            p: { xs: 2.5, sm: 3.5, md: 4 },
            maxWidth: 560,
          }}
        >
          <Typography
            sx={{
              color: "#DDBE70",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 2.5,
              mb: 1.5,
            }}
          >
            THE ART OF LIVING
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 24, sm: 32, md: 36 },
              fontWeight: 900,
              lineHeight: 1.18,
              letterSpacing: "-1px",
            }}
          >
            Every Piece.
            <br />
            A Story of Comfort.
          </Typography>

          <Typography
            sx={{
              mt: 1.3,
              maxWidth: 390,
              color: "#C3CCDA",
              fontSize: 12,
              lineHeight: 1.8,
            }}
          >
            Manage your curated furniture collection and bring beautiful
            living spaces closer to everyone.
          </Typography>

          <Box
            sx={{
              mt: 2.2,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{
                width: 27,
                height: 2,
                bgcolor: "#DDBE70",
              }}
            />
            <Typography
              sx={{
                color: "#E5C46B",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 1,
              }}
            >
              FURNIRENT COLLECTION
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            position: "absolute",
            right: { xs: 15, md: 65 },
            bottom: 22,
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            gap: 1,
            color: "#E5C46B",
          }}
        >
          <FiGrid size={17} />
          <Typography sx={{ fontSize: 10, fontWeight: 800, letterSpacing: 1 }}>
            CURATED INTERIORS
          </Typography>
        </Box>
      </Paper>

      {/* STATISTIC CARDS */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
          },
          gap: { xs: 1.5, md: 2 },
          mb: 3.5,
        }}
      >
        {[
          {
            title: "Total Collection",
            value: furniture.length,
            detail: "Furniture pieces",
            icon: <FiPackage size={20} />,
            accent: "#B58B39",
            bg: "#F8F0DE",
          },
          {
            title: "Available",
            value: available,
            detail: "Ready to rent",
            icon: <FiLayers size={20} />,
            accent: "#38866A",
            bg: "#EAF4ED",
          },
          {
            title: "On Rental",
            value: rented,
            detail: "Currently occupied",
            icon: <FiShoppingBag size={20} />,
            accent: "#B58B39",
            bg: "#FFF4E0",
          },
          {
            title: "Total Stock",
            value: totalStock,
            detail: "Units in inventory",
            icon: <FiBox size={20} />,
            accent: "#627CA4",
            bg: "#EDF1F8",
          },
        ].map((stat, index) => (
          <Paper
            key={stat.title}
            elevation={0}
            sx={{
              position: "relative",
              overflow: "hidden",
              p: { xs: 1.7, sm: 2.3 },
              border: "1px solid #E9EBEF",
              borderRadius: "15px",
              bgcolor: "#FFFFFF",
              "&:hover": {
                borderColor: "#DDBE70",
                boxShadow: "0 10px 24px rgba(23,36,61,0.06)",
                transform: "translateY(-3px)",
              },
              transition: "all 0.25s ease",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "12px",
                  display: "grid",
                  placeItems: "center",
                  color: stat.accent,
                  bgcolor: stat.bg,
                }}
              >
                {stat.icon}
              </Box>

              <Typography
                sx={{
                  color: "#B5BBC5",
                  fontSize: 10,
                  fontWeight: 800,
                }}
              >
                0{index + 1}
              </Typography>
            </Box>

            <Typography
              sx={{
                color: "#17243D",
                fontSize: { xs: 25, sm: 29 },
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              {stat.value}
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: "#344054",
                fontSize: 11,
                fontWeight: 800,
              }}
            >
              {stat.title}
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                color: "#A0A6B1",
                fontSize: 10,
              }}
            >
              {stat.detail}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* COLLECTION NAVIGATION */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#17243D",
              fontSize: 19,
              fontWeight: 900,
              letterSpacing: "-0.5px",
            }}
          >
            Explore Collection
          </Typography>

          <Typography
            sx={{
              mt: 0.5,
              color: "#9299A6",
              fontSize: 11,
            }}
          >
            Browse furniture by interior category.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.7,
            color: "#A17B30",
          }}
        >
          <FiTrendingUp size={15} />
          <Typography sx={{ fontSize: 10, fontWeight: 800 }}>
            INVENTORY OVERVIEW
          </Typography>
        </Box>
      </Box>

      {/* CATEGORY PILLS */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          pb: 1.5,
          mb: 2,
          "&::-webkit-scrollbar": {
            height: 3,
          },
          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#DDBE70",
            borderRadius: 5,
          },
        }}
      >
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => setActiveCategory(category)}
            sx={{
              flexShrink: 0,
              px: 2,
              py: 1,
              minWidth: "auto",
              borderRadius: "8px",
              textTransform: "none",
              fontSize: 11,
              fontWeight: 800,
              bgcolor:
                activeCategory === category ? "#17243D" : "#FFFFFF",
              color:
                activeCategory === category ? "#E5C46B" : "#7B8493",
              border:
                activeCategory === category
                  ? "1px solid #17243D"
                  : "1px solid #E9EBEF",
              "&:hover": {
                bgcolor:
                  activeCategory === category ? "#293B5B" : "#FFF8E9",
                borderColor: "#DDBE70",
                color: activeCategory === category ? "#E5C46B" : "#A17B30",
              },
            }}
          >
            {category}
          </Button>
        ))}
      </Box>

      {/* INVENTORY PANEL */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: "17px",
          border: "1px solid #E9EBEF",
          overflow: "hidden",
          bgcolor: "#FFFFFF",
        }}
      >
        {/* Inventory toolbar */}
        <Box
          sx={{
            p: { xs: 2, sm: 2.5 },
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#17243D",
                fontSize: 16,
                fontWeight: 900,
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
              A complete overview of your furniture assets.
            </Typography>
          </Box>

          <TextField
            size="small"
            placeholder="Search furniture..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <FiSearch size={16} color="#9299A6" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              width: { xs: "100%", sm: 250 },
              "& .MuiOutlinedInput-root": {
                borderRadius: "9px",
                bgcolor: "#F9FAFB",
                fontSize: 11,
                "& fieldset": {
                  borderColor: "#E9EBEF",
                },
                "&:hover fieldset": {
                  borderColor: "#DDBE70",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#B58B39",
                },
              },
            }}
          />
        </Box>

        <Divider sx={{ borderColor: "#ECEEF2" }} />

        {/* TABLE */}
        <Box sx={{ width: "100%", overflowX: "auto" }}>
          <Box sx={{ minWidth: 850 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns:
                  "2.1fr 1.1fr 1.15fr 0.65fr 1fr 0.75fr",
                px: 2.5,
                py: 1.8,
                bgcolor: "#F8F9FB",
                alignItems: "center",
              }}
            >
              {[
                "FURNITURE",
                "CATEGORY",
                "RENTAL PRICE",
                "STOCK",
                "STATUS",
                "ACTION",
              ].map((heading) => (
                <Typography
                  key={heading}
                  sx={{
                    color: "#9AA1AE",
                    fontSize: 9,
                    fontWeight: 900,
                    letterSpacing: 0.8,
                  }}
                >
                  {heading}
                </Typography>
              ))}
            </Box>

            {filteredFurniture.map((item, index) => {
              const status = statusStyle(item.status);

              return (
                <Box
                  key={item.id}
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "2.1fr 1.1fr 1.15fr 0.65fr 1fr 0.75fr",
                    alignItems: "center",
                    px: 2.5,
                    py: 1.6,
                    borderTop: "1px solid #F0F1F4",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: "#FFFCF5",
                    },
                  }}
                >
                  {/* IMAGE AND NAME */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      minWidth: 0,
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        flexShrink: 0,
                      }}
                    >
                      <Avatar
                        variant="rounded"
                        src={item.image}
                        alt={item.name}
                        sx={{
                          width: 60,
                          height: 55,
                          borderRadius: "9px",
                          border: "1px solid #ECEEF2",
                          bgcolor: "#F2F2F2",
                        }}
                      />

                      <Box
                        sx={{
                          position: "absolute",
                          bottom: -5,
                          right: -5,
                          width: 17,
                          height: 17,
                          borderRadius: "50%",
                          bgcolor: "#FFFFFF",
                          display: "grid",
                          placeItems: "center",
                          color: "#A17B30",
                          border: "1px solid #E9EBEF",
                        }}
                      >
                        <Typography sx={{ fontSize: 8, fontWeight: 900 }}>
                          {index + 1}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          color: "#17243D",
                          fontSize: 11,
                          fontWeight: 900,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.name}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.5,
                          color: "#A0A6B1",
                          fontSize: 9,
                        }}
                      >
                        FR-{String(item.id).padStart(3, "0")}
                      </Typography>
                    </Box>
                  </Box>

                  {/* CATEGORY */}
                  <Typography
                    sx={{
                      color: "#687386",
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  >
                    {item.category}
                  </Typography>

                  {/* PRICE */}
                  <Typography
                    sx={{
                      color: "#17243D",
                      fontSize: 12,
                      fontWeight: 900,
                    }}
                  >
                    ₹{item.price.toLocaleString("en-IN")}
                    <Typography
                      component="span"
                      sx={{
                        color: "#9AA1AE",
                        fontSize: 9,
                        fontWeight: 400,
                      }}
                    >
                      {" "}/ month
                    </Typography>
                  </Typography>

                  {/* STOCK */}
                  <Typography
                    sx={{
                      color: item.stock === 0 ? "#C45C5C" : "#344054",
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    {String(item.stock).padStart(2, "0")}
                  </Typography>

                  {/* STATUS */}
                  <Chip
                    label={item.status}
                    size="small"
                    sx={{
                      width: "fit-content",
                      height: 25,
                      bgcolor: status.bg,
                      color: status.color,
                      fontSize: 9,
                      fontWeight: 800,
                      borderRadius: "7px",
                      "& .MuiChip-label": {
                        px: 1.2,
                      },
                    }}
                  />

                  {/* ACTIONS */}
                  <Box sx={{ display: "flex", gap: 0.8 }}>
                    <IconButton
                      onClick={() => openEdit(item)}
                      aria-label="Edit furniture"
                      size="small"
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "9px",
                        color: "#A17B30",
                        bgcolor: "#FBF4E4",
                        "&:hover": {
                          bgcolor: "#EEDDB5",
                        },
                      }}
                    >
                      <FiEdit2 size={14} />
                    </IconButton>

                    <IconButton
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete furniture"
                      size="small"
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "9px",
                        color: "#C45C5C",
                        bgcolor: "#FCEFEF",
                        "&:hover": {
                          bgcolor: "#F4DCDC",
                        },
                      }}
                    >
                      <FiTrash2 size={14} />
                    </IconButton>
                  </Box>
                </Box>
              );
            })}

            {filteredFurniture.length === 0 && (
              <Box
                sx={{
                  py: 7,
                  textAlign: "center",
                }}
              >
                <FiPackage size={30} color="#B5BBC5" />

                <Typography
                  sx={{
                    mt: 1.5,
                    color: "#17243D",
                    fontSize: 14,
                    fontWeight: 800,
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
            )}
          </Box>
        </Box>

        {/* TABLE FOOTER */}
        <Divider sx={{ borderColor: "#ECEEF2" }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2.5,
            py: 1.7,
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography sx={{ color: "#9299A6", fontSize: 10 }}>
            Showing {filteredFurniture.length} of {furniture.length} items
          </Typography>

          <Typography
            sx={{
              color: "#A17B30",
              fontSize: 9,
              fontWeight: 900,
              letterSpacing: 1,
            }}
          >
            FURNIRENT · PREMIUM COLLECTION
          </Typography>
        </Box>
      </Paper>

      {/* ADD / EDIT FURNITURE DIALOG */}
      <Dialog
        open={openForm}
        onClose={closeForm}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "18px",
              overflow: "hidden",
            },
          },
        }}
      >
        <Box
          sx={{
            bgcolor: "#17243D",
            color: "#FFFFFF",
            px: 3,
            py: 2.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#DDBE70",
                fontSize: 9,
                fontWeight: 900,
                letterSpacing: 1.5,
                mb: 0.7,
              }}
            >
              FURNIRENT COLLECTION
            </Typography>

            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 900,
              }}
            >
              {editingId !== null ? "Edit Furniture" : "Create New Piece"}
            </Typography>

            <Typography
              sx={{
                color: "#C2CBD9",
                fontSize: 10,
                mt: 0.5,
              }}
            >
              Complete the details for your furniture item.
            </Typography>
          </Box>

          <IconButton
            onClick={closeForm}
            sx={{
              color: "#E5C46B",
              bgcolor: "rgba(255,255,255,0.08)",
              borderRadius: "9px",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.16)",
              },
            }}
          >
            <FiX size={18} />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              gap: 2,
              mt: 0.5,
            }}
          >
            {fields.map((field) => (
              <Box
                key={field.name}
                sx={{
                  gridColumn:
                    field.name === "name" ? "1 / -1" : "auto",
                }}
              >
                <Typography
                  sx={{
                    color: "#344054",
                    fontSize: 11,
                    fontWeight: 800,
                    mb: 0.8,
                  }}
                >
                  {field.label}
                </Typography>

                <TextField
                  fullWidth
                  size="small"
                  type={field.type === "number" ? "number" : "text"}
                  select={field.type === "select"}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={(event) =>
                    setFormData((previous) => ({
                      ...previous,
                      [field.name]: event.target.value,
                    }))
                  }
                  slotProps={{
                    htmlInput:
                      field.name === "stock"
                        ? { min: 0, step: 1 }
                        : field.name === "price"
                          ? { min: 1 }
                          : {},
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "9px",
                      fontSize: 12,
                      bgcolor: "#FAFAFB",
                      "&:hover fieldset": {
                        borderColor: "#B58B39",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#B58B39",
                      },
                    },
                  }}
                >
                  {field.type === "select" &&
                    categories
                      .filter((category) => category !== "All")
                      .map((category) => (
                        <MenuItem
                          key={category}
                          value={category}
                          sx={{ fontSize: 12 }}
                        >
                          {category}
                        </MenuItem>
                      ))}
                </TextField>
              </Box>
            ))}
          </Box>

          {/* IMAGE UPLOAD */}
          <Box sx={{ mt: 2.5 }}>
            <Typography
              sx={{
                color: "#344054",
                fontSize: 11,
                fontWeight: 800,
                mb: 1,
              }}
            >
              Furniture Photography
            </Typography>

            <Button
              component="label"
              fullWidth
              sx={{
                minHeight: 125,
                border: "1px dashed #D8DCE3",
                borderRadius: "11px",
                bgcolor: "#FAFAFB",
                color: "#7B8493",
                display: "flex",
                flexDirection: "column",
                gap: 1,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#FFFCF5",
                  borderColor: "#B58B39",
                },
              }}
            >
              {image ? (
                <Box
                  component="img"
                  src={image}
                  alt="Furniture preview"
                  sx={{
                    width: 100,
                    height: 65,
                    borderRadius: "8px",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <FiImage size={25} />
              )}

              <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
                {image ? "Change Image" : "Upload Furniture Image"}
              </Typography>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={handleImage}
              />
            </Button>
          </Box>

          {error && (
            <Typography
              sx={{
                color: "#C45C5C",
                fontSize: 11,
                mt: 1.5,
              }}
            >
              {error}
            </Typography>
          )}

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1.3,
              mt: 3,
            }}
          >
            <Button
              onClick={closeForm}
              sx={{
                color: "#667085",
                textTransform: "none",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              Cancel
            </Button>

            <Button
              onClick={handleSubmit}
              variant="contained"
              startIcon={<FiPlus size={15} />}
              sx={{
                px: 2.5,
                py: 1.1,
                borderRadius: "9px",
                bgcolor: "#17243D",
                color: "#E5C46B",
                textTransform: "none",
                fontSize: 12,
                fontWeight: 800,
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#293B5B",
                  boxShadow: "none",
                },
              }}
            >
              {editingId !== null ? "Save Changes" : "Add Furniture"}
            </Button>
          </Box>
        </DialogContent>
      </Dialog>                 
    </Box>
  );
};

export default AdminFurniture;
