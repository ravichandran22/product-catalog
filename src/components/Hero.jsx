import { Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import { motion } from "framer-motion";
import SearchBar from "./SearchBar";

const Hero = ({
  categoryCount,
  favoriteCount,
  onCtaClick,
  onSearchChange,
  productCount,
  searchValue,
}) => (
  <Container maxWidth="xl" sx={{ pt: { xs: 3, md: 6 } }}>
    <Box
      component={motion.section}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      sx={{
        position: "relative",
        overflow: "hidden",
        p: { xs: 2.25, sm: 3, md: 5 },
        borderRadius: { xs: "24px", md: "32px" },
        border: "1px solid",
        borderColor: "divider",
        background:
          "linear-gradient(135deg, rgba(99,102,241,0.32), rgba(6,182,212,0.18)), rgba(255,255,255,0.03)",
      }}
    >
        <Stack spacing={{ xs: 3, md: 4 }}>
        <Chip
          icon={<BoltRoundedIcon />}
          label="2026 startup-quality UI system"
          sx={{ width: "fit-content", bgcolor: "rgba(255,255,255,0.12)" }}
        />

        <Box sx={{ maxWidth: 820 }}>
          <Typography variant="h1">Dynamic Product Catalog</Typography>
          <Typography
            color="text.secondary"
            sx={{ mt: 2, fontSize: { xs: "0.98rem", md: "1.1rem" }, maxWidth: 720 }}
          >
            Browse premium products across cars, bikes, phones, and computers with
            fast search, category-first discovery, and dynamic detail views powered
            entirely by flexible product property arrays.
          </Typography>
        </Box>

        <Stack
          alignItems={{ xs: "stretch", md: "center" }}
          direction={{ xs: "column", md: "row" }}
          spacing={2}
        >
          <SearchBar
            onChange={onSearchChange}
            placeholder="Search products, categories, specs, or brands"
            value={searchValue}
          />
          <Button
            onClick={onCtaClick}
            size="large"
            startIcon={<ExploreRoundedIcon />}
            sx={{
              minWidth: { xs: "100%", md: 210 },
              minHeight: 56,
              background: "linear-gradient(135deg, #6366F1, #06B6D4)",
              color: "#fff",
            }}
            variant="contained"
          >
            Explore catalog
          </Button>
        </Stack>

        <Stack direction="row" flexWrap="wrap" gap={1}>
          <Chip label={`${productCount} products`} variant="outlined" />
          <Chip label={`${categoryCount} categories`} variant="outlined" />
          <Chip label={`${favoriteCount} favorites saved`} variant="outlined" />
        </Stack>
      </Stack>
    </Box>
  </Container>
);

export default Hero;
