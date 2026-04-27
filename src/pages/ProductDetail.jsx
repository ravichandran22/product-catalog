import { useEffect, useMemo } from "react";
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import { motion } from "framer-motion";
import { Link, useNavigate, useParams } from "react-router-dom";
import PropertyList from "../components/PropertyList";
import SimilarProducts from "../components/SimilarProducts";
import { getSimilarProducts } from "../utils/helpers";

const ProductDetail = ({
  compareIds,
  favoriteIds,
  onCompareToggle,
  onFavoriteToggle,
  onMarkViewed,
  onShare,
  products,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = useMemo(
    () => products.find((item) => item.id === id),
    [id, products]
  );

  const similarProducts = useMemo(
    () => (product ? getSimilarProducts(products, product, 4) : []),
    [product, products]
  );

  useEffect(() => {
    if (product) {
      onMarkViewed(product.id);
    }
  }, [onMarkViewed, product]);

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Stack
          alignItems="center"
          justifyContent="center"
          spacing={2}
          sx={{
            minHeight: 360,
            border: "1px dashed",
            borderColor: "divider",
            borderRadius: "24px",
            bgcolor: "background.paper",
            textAlign: "center",
          }}
        >
          <Typography variant="h3">Product not found</Typography>
          <Typography color="text.secondary">
            The selected product could not be located. Head back to the catalog and pick another one.
          </Typography>
          <Button onClick={() => navigate("/")} variant="contained">
            Return home
          </Button>
        </Stack>
      </Container>
    );
  }

  const detailLink = `${window.location.origin}/item/${product.id}`;

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
      <Stack spacing={{ xs: 4, md: 5 }}>
        <Breadcrumbs sx={{ wordBreak: "break-word" }}>
          <Link to="/">Home</Link>
          <Typography color="text.secondary">{product.category}</Typography>
          <Typography color="text.primary">{product.itemname}</Typography>
        </Breadcrumbs>

        <Button
          onClick={() => navigate(-1)}
          startIcon={<ArrowBackRoundedIcon />}
          sx={{ width: "fit-content" }}
          variant="outlined"
        >
          Back
        </Button>

        <Box
          component={motion.section}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.1fr 0.9fr" },
            gap: { xs: 3, lg: 4 },
            alignItems: "stretch",
          }}
        >
          <Box
            sx={{
              overflow: "hidden",
              borderRadius: { xs: "24px", md: "32px" },
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Box
              alt={product.itemname}
              component="img"
              loading="lazy"
              src={product.image}
              sx={{
                width: "100%",
                height: "100%",
                minHeight: { xs: 240, sm: 320, md: 360 },
                objectFit: "cover",
              }}
            />
          </Box>

          <Stack
            spacing={{ xs: 2.5, md: 3 }}
            sx={{
              p: { xs: 2.25, md: 4 },
              borderRadius: { xs: "24px", md: "32px" },
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Chip label={product.category} sx={{ width: "fit-content" }} />

            <Box>
              <Typography variant="h2">{product.itemname}</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Dynamic product detail rendering powered by the raw itemprops array, so each category can express its own spec model without fragile UI branching.
              </Typography>
            </Box>

            <Stack direction="row" flexWrap="wrap" gap={1.25}>
              <Button
                onClick={() => onFavoriteToggle(product.id)}
                startIcon={
                  favoriteIds.includes(product.id) ? (
                    <FavoriteRoundedIcon />
                  ) : (
                    <FavoriteBorderRoundedIcon />
                  )
                }
                sx={{ width: { xs: "100%", sm: "auto" } }}
                variant="contained"
              >
                {favoriteIds.includes(product.id) ? "Favorited" : "Add favorite"}
              </Button>
              <Button
                onClick={() => onCompareToggle(product.id)}
                startIcon={<CompareArrowsRoundedIcon />}
                sx={{ width: { xs: "100%", sm: "auto" } }}
                variant="outlined"
              >
                {compareIds.includes(product.id) ? "Remove compare" : "Add compare"}
              </Button>
              <Button
                onClick={() => onShare(detailLink)}
                startIcon={<ShareRoundedIcon />}
                sx={{ width: { xs: "100%", sm: "auto" } }}
                variant="outlined"
              >
                Share
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Divider />

        <Stack spacing={2}>
          <Box>
            <Typography variant="h3">Specifications</Typography>
            <Typography color="text.secondary">
              Every specification below is rendered dynamically by iterating over the current product&apos;s available properties.
            </Typography>
          </Box>
          <PropertyList properties={product.itemprops} />
        </Stack>

        <Divider />

        <SimilarProducts
          compareIds={compareIds}
          favoriteIds={favoriteIds}
          onCompareToggle={onCompareToggle}
          onFavoriteToggle={onFavoriteToggle}
          onShare={onShare}
          products={similarProducts}
        />
      </Stack>
    </Container>
  );
};

export default ProductDetail;
