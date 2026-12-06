import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import TableCell from "@mui/material/TableCell";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { SHADOW } from "@/theme/globalStyles";
import Menu from "@mui/material/Menu";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";

export interface ActionProps<T> {
  label: string;
  icon: React.ElementType;
  color?: "primary" | "secondary" | "error" | "info";
  onClick: (data: T) => void;
}

interface ActionTableProps<T> {
  data: T;
  actions: ActionProps<T>[];
}

const ActionTable = <T,>({ data, actions }: ActionTableProps<T>) => {
  const [actionMenuAnchor, setActionMenuAnchor] = useState<null | HTMLElement>(
    null,
  );

  const handleClose = () => {
    setActionMenuAnchor(null);
  };

  return (
    <TableCell align="right">
      <IconButton
        onClick={(e) => setActionMenuAnchor(e.currentTarget)}
        id="actions-menu">
        <MoreVertIcon />
      </IconButton>

      <Menu
        id="actions-menu"
        anchorEl={actionMenuAnchor}
        open={Boolean(actionMenuAnchor)}
        onClose={() => setActionMenuAnchor(null)}
        slotProps={{
          paper: {
            sx: {
              boxShadow: SHADOW,
            },
          },
        }}>
        <Box sx={{ px: 1, py: 0 }}>
          {actions.map((action, index) => {
            const Icon = action.icon;

            return (
              <MenuItem
                key={index}
                onClick={() => {
                  action.onClick(data);
                  handleClose();
                }}
                sx={{ borderRadius: 1, px: 1.5, py: 1.3 }}>
                <ListItemIcon>
                  <Icon
                    fontSize="small"
                    color={action.color === "error" ? "error" : "inherit"}
                  />
                </ListItemIcon>
                {action.label}
              </MenuItem>
            );
          })}
        </Box>
      </Menu>
    </TableCell>
  );
};

export default ActionTable;
