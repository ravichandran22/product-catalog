import { Box, Stack, Typography } from "@mui/material";
import ProductCard from "./ProductCard";

const SimilarProducts = ({
  compareIds,
  favoriteIds,
  onCompareToggle,
  onFavoriteToggle,
  onShare,
  products,
}) => {
  if (!products.length) {
    return null;
  }

  return (
    <Stack spacing={2}>
      <Box>
        <Typography variant="h3">Similar products</Typography>
        <Typography color="text.secondary">
          More products from the same category to keep the discovery flow going.
        </Typography>
      </Box>

      <Box
        sx={{
          display: { xs: "grid", sm: "flex" },
          gridTemplateColumns: { xs: "1fr", sm: "none" },
          gap: 2,
          overflowX: { xs: "visible", sm: "auto" },
          pb: 1,
          scrollSnapType: { xs: "none", sm: "x mandatory" },
        }}
      >
        {products.map((product) => (
          <Box key={product.id} sx={{ scrollSnapAlign: { xs: "unset", sm: "start" }, width: { xs: "100%", sm: "auto" } }}>
            <ProductCard
              isCompared={compareIds.includes(product.id)}
              isFavorite={favoriteIds.includes(product.id)}
              onCompareToggle={onCompareToggle}
              onFavoriteToggle={onFavoriteToggle}
              onShare={(selectedItem) => onShare(`${window.location.origin}/item/${selectedItem.id}`)}
              product={product}
            />
          </Box>
        ))}
      </Box>
    </Stack>
  );
};

export default SimilarProducts;
