import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getTopProperties } from "../utils/helpers";

const ProductCard = ({
  isCompared,
  isFavorite,
  onCompareToggle,
  onFavoriteToggle,
  onShare,
  product,
}) => {
  const previewProps = getTopProperties(product);

  return (
    <Box
      component={motion.div}
      whileHover={{ y: -8 }}
    >
      <Card
        sx={{
          minWidth: { xs: "100%", sm: 300, md: 320 },
          width: { xs: "100%", sm: "auto" },
          maxWidth: { xs: "100%", md: 360 },
          height: "100%",
          borderRadius: { xs: "20px", md: "24px" },
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <Box sx={{ position: "relative" }}>
          <CardMedia
            alt={product.itemname}
            component="img"
            height="220"
            image={product.image}
            loading="lazy"
          />
          <Stack
            direction="row"
            spacing={1}
            sx={{ position: "absolute", top: 12, right: 12 }}
          >
            <Tooltip title={isFavorite ? "Remove favorite" : "Save favorite"}>
              <IconButton
                onClick={() => onFavoriteToggle(product.id)}
                sx={{ bgcolor: "rgba(11,17,32,0.52)" }}
              >
                {isFavorite ? (
                  <FavoriteRoundedIcon color="error" />
                ) : (
                  <FavoriteBorderRoundedIcon sx={{ color: "#fff" }} />
                )}
              </IconButton>
            </Tooltip>

            <Tooltip title={isCompared ? "Remove from compare" : "Add to compare"}>
              <IconButton
                onClick={() => onCompareToggle(product.id)}
                sx={{ bgcolor: "rgba(11,17,32,0.52)" }}
              >
                <CompareArrowsRoundedIcon color={isCompared ? "secondary" : "inherit"} />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>

        <CardContent sx={{ flexGrow: 1, p: { xs: 2, md: 2.5 } }}>
          <Stack spacing={1.75}>
            <Chip label={product.category} sx={{ width: "fit-content" }} />
            <Typography variant="h4">{product.itemname}</Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {previewProps.map((property) => (
                <Chip
                  key={`${product.id}-${property.label}`}
                  label={`${property.label}: ${property.value}`}
                  size="small"
                  variant="outlined"
                />
              ))}
            </Stack>
          </Stack>
        </CardContent>

        <CardActions
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 1,
            px: { xs: 2, md: 2.5 },
            pb: { xs: 2, md: 2.5 },
            pt: 0,
          }}
        >
          <Button
            component={Link}
            endIcon={<ArrowOutwardRoundedIcon />}
            to={`/item/${product.id}`}
            sx={{ width: { xs: "100%", sm: "auto" } }}
            variant="contained"
          >
            View details
          </Button>
          <Tooltip title="Share item">
            <IconButton onClick={() => onShare(product)} sx={{ alignSelf: { xs: "flex-end", sm: "center" } }}>
              <ShareRoundedIcon />
            </IconButton>
          </Tooltip>
        </CardActions>
      </Card>
    </Box>
  );
};

export default ProductCard;
