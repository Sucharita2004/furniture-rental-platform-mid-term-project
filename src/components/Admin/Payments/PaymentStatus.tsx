
import { Chip } from "@mui/material";

export type PaymentStatusType =
  | "Completed"
  | "Pending"
  | "Failed"
  | "Refunded"
  | "Processing";

interface PaymentStatusProps {
  status: PaymentStatusType;
}

const PaymentStatus = ({ status }: PaymentStatusProps) => {
  const statusStyles: Record<
    PaymentStatusType,
    { background: string; color: string; dot: string }
  > = {
    Completed: {
      background: "#EAF4ED",
      color: "#43845A",
      dot: "#43845A",
    },
    Pending: {
      background: "#FFF5E5",
      color: "#B78332",
      dot: "#D9A441",
    },
    Failed: {
      background: "#FCEDEE",
      color: "#C45A60",
      dot: "#C45A60",
    },
    Refunded: {
      background: "#F0EDFA",
      color: "#7962AE",
      dot: "#7962AE",
    },
    Processing: {
      background: "#EAF0F8",
      color: "#52749E",
      dot: "#52749E",
    },
  };

  const style = statusStyles[status];

  return (
    <Chip
      size="small"
      label={
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: style.dot,
            }}
          />
          {status}
        </span>
      }
      sx={{
        height: 27,
        borderRadius: 1.5,
        backgroundColor: style.background,
        color: style.color,
        fontSize: 10,
        fontWeight: 800,
        "& .MuiChip-label": {
          px: 1.2,
        },
      }}
    />
  );
};

export default PaymentStatus;
