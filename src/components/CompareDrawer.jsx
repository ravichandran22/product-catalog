import {
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import { Link } from "react-router-dom";
import { getPropertyMap } from "../utils/helpers";

const CompareDrawer = ({
  favoriteIds,
  onClearCompare,
  onClose,
  onCompareToggle,
  onFavoriteToggle,
  open,
  products,
}) => {
  const labels = [
    ...new Set(products.flatMap((item) => item.itemprops.map((prop) => prop.label))),
  ];

  return (
    <Drawer anchor="right" onClose={onClose} open={open}>
      <Box sx={{ width: { xs: "100vw", md: 580 }, p: 3 }}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <Box>
            <Typography variant="h3">Compare products</Typography>
            <Typography color="text.secondary">
              Line up up to four products and compare their dynamic specs side by side.
            </Typography>
          </Box>
          <IconButton onClick={onClose}>
            <CloseRoundedIcon />
          </IconButton>
        </Stack>

        {products.length ? (
          <Stack spacing={2.5}>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {products.map((product) => (
                <Chip
                  key={product.id}
                  label={product.itemname}
                  onDelete={() => onCompareToggle(product.id)}
                  variant="outlined"
                />
              ))}
            </Stack>

            <Box sx={{ overflowX: "auto" }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Spec</TableCell>
                    {products.map((product) => (
                      <TableCell key={product.id}>
                        <Stack spacing={1}>
                          <Typography variant="subtitle2">{product.itemname}</Typography>
                          <Stack direction="row" spacing={1}>
                            <Button component={Link} size="small" to={`/item/${product.id}`}>
                              Open
                            </Button>
                            <IconButton
                              size="small"
                              onClick={() => onFavoriteToggle(product.id)}
                            >
                              <FavoriteRoundedIcon
                                color={favoriteIds.includes(product.id) ? "error" : "disabled"}
                                fontSize="small"
                              />
                            </IconButton>
                          </Stack>
                        </Stack>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {labels.map((label) => (
                    <TableRow key={label}>
                      <TableCell>{label}</TableCell>
                      {products.map((product) => {
                        const propertyMap = getPropertyMap(product);

                        return (
                          <TableCell key={`${product.id}-${label}`}>
                            {propertyMap[label] || "-"}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>

            <Divider />

            <Button onClick={onClearCompare} variant="outlined">
              Clear compare
            </Button>
          </Stack>
        ) : (
          <Stack
            alignItems="center"
            justifyContent="center"
            spacing={1.5}
            sx={{ minHeight: 260, textAlign: "center" }}
          >
            <Typography variant="h4">No products selected yet</Typography>
            <Typography color="text.secondary">
              Add products from the catalog cards or product detail page to compare them here.
            </Typography>
          </Stack>
        )}
      </Box>
    </Drawer>
  );
};

export default CompareDrawer;
