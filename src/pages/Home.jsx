import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  Container,
  Divider,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import DirectionsCarRoundedIcon from "@mui/icons-material/DirectionsCarRounded";
import LaptopMacRoundedIcon from "@mui/icons-material/LaptopMacRounded";
import SmartphoneRoundedIcon from "@mui/icons-material/SmartphoneRounded";
import TwoWheelerRoundedIcon from "@mui/icons-material/TwoWheelerRounded";
import CategoryCard from "../components/CategoryCard";
import FilterBar from "../components/FilterBar";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import {
  categoryMeta,
  categoryOrder,
  filterAndSortProducts,
  groupByCategory,
} from "../utils/helpers";

const iconMap = {
  Cars: <DirectionsCarRoundedIcon color="primary" fontSize="large" />,
  Bikes: <TwoWheelerRoundedIcon color="success" fontSize="large" />,
  Phones: <SmartphoneRoundedIcon color="secondary" fontSize="large" />,
  Computers: <LaptopMacRoundedIcon color="warning" fontSize="large" />,
};

const Home = ({
  compareIds,
  favoriteIds,
  onCompareToggle,
  onFavoriteToggle,
  onShare,
  products,
  recentProducts,
}) => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortValue, setSortValue] = useState("az");
  const [isLoading, setIsLoading] = useState(true);
  const deferredSearch = useDeferredValue(searchValue);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timeout);
  }, []);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        search: deferredSearch,
        category: selectedCategory,
        sort: sortValue,
      }),
    [deferredSearch, products, selectedCategory, sortValue]
  );

  const groupedProducts = useMemo(() => {
    const grouped = groupByCategory(filteredProducts);

    return categoryOrder.reduce((accumulator, category) => {
      if (grouped[category]?.length) {
        accumulator[category] = grouped[category];
      }

      return accumulator;
    }, {});
  }, [filteredProducts]);

  const allCategoryCounts = useMemo(() => groupByCategory(products), [products]);

  const resetFilters = () => {
    setSearchValue("");
    setSelectedCategory("All");
    setSortValue("az");
  };

  const scrollToCatalog = () => {
    document.getElementById("catalog-sections")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Stack spacing={{ xs: 3.5, md: 5 }}>
      <Hero
        categoryCount={categoryOrder.length}
        favoriteCount={favoriteIds.length}
        onCtaClick={scrollToCatalog}
        onSearchChange={setSearchValue}
        productCount={products.length}
        searchValue={searchValue}
      />

      <FilterBar
        categories={categoryOrder}
        onCategoryChange={setSelectedCategory}
        onReset={resetFilters}
        onSearchChange={setSearchValue}
        onSortChange={setSortValue}
        searchValue={searchValue}
        selectedCategory={selectedCategory}
        sortValue={sortValue}
      />

      <Container maxWidth="xl">
        <Stack spacing={{ xs: 4.5, md: 6 }}>
          <Box>
            <Typography variant="h3">Category overview</Typography>
            <Typography color="text.secondary">
              Quick filters designed for fast recruiter demos and frictionless browsing.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
                xl: "repeat(4, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            {categoryOrder.map((category) => (
              <CategoryCard
                active={selectedCategory === category}
                count={allCategoryCounts[category]?.length || 0}
                description={categoryMeta[category].description}
                icon={iconMap[category]}
                key={category}
                onClick={() =>
                  setSelectedCategory((currentCategory) =>
                    currentCategory === category ? "All" : category
                  )
                }
                title={category}
              />
            ))}
          </Box>

          {!!recentProducts.length && (
            <Box>
              <Stack
                alignItems={{ xs: "flex-start", md: "center" }}
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                mb={2}
                spacing={1}
              >
                <Box>
                  <Typography variant="h3">Recently viewed</Typography>
                  <Typography color="text.secondary">
                    Persisted locally so the experience feels product-aware across sessions.
                  </Typography>
                </Box>
                <Chip label={`${recentProducts.length} tracked`} variant="outlined" />
              </Stack>
              <Box
                sx={{
                  display: { xs: "grid", sm: "flex" },
                  gridTemplateColumns: { xs: "1fr", sm: "none" },
                  gap: 2.5,
                  overflowX: { xs: "visible", sm: "auto" },
                  py: 1,
                  pb: 1.5,
                }}
              >
                {recentProducts.map((product) => (
                  <ProductCard
                    isCompared={compareIds.includes(product.id)}
                    isFavorite={favoriteIds.includes(product.id)}
                    key={product.id}
                    onCompareToggle={onCompareToggle}
                    onFavoriteToggle={onFavoriteToggle}
                    onShare={(item) =>
                      onShare(`${window.location.origin}/item/${item.id}`)
                    }
                    product={product}
                  />
                ))}
              </Box>
            </Box>
          )}

          <Divider />

          <Box id="catalog-sections">
            <Stack
              alignItems={{ xs: "flex-start", md: "center" }}
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              mb={2}
              spacing={1}
            >
              <Box>
                <Typography variant="h3">Category sections</Typography>
                <Typography color="text.secondary">
                  Every product card is driven by real data with no hardcoded spec rendering.
                </Typography>
              </Box>
              <Chip label={`${filteredProducts.length} matching products`} variant="outlined" />
            </Stack>

            {isLoading ? (
              <Stack spacing={3}>
                {[...Array.from({ length: 3 })].map((_, index) => (
                  <Stack key={index} spacing={2}>
                    <Skeleton height={34} width={260} />
                    <Box sx={{ display: "flex", gap: 2, overflow: "hidden" }}>
                      {[...Array.from({ length: 3 })].map((__, cardIndex) => (
                        <Skeleton
                          height={340}
                          key={cardIndex}
                          sx={{ borderRadius: "24px", minWidth: 300 }}
                          variant="rounded"
                          width={320}
                        />
                      ))}
                    </Box>
                  </Stack>
                ))}
              </Stack>
            ) : filteredProducts.length ? (
              <Stack spacing={{ xs: 4, md: 5 }}>
                {Object.entries(groupedProducts).map(([category, items]) => (
                  <Box key={category}>
                    <Stack
                      alignItems={{ xs: "flex-start", md: "center" }}
                      direction={{ xs: "column", md: "row" }}
                      justifyContent="space-between"
                      mb={2}
                      spacing={1}
                    >
                      <Box>
                        <Typography variant="h3">{category}</Typography>
                        <Typography color="text.secondary">
                          {categoryMeta[category].description}
                        </Typography>
                      </Box>
                      <Chip label={`${items.length} items`} variant="outlined" />
                    </Stack>

                    <Box
                      sx={{
                        display: { xs: "grid", sm: "flex" },
                        gridTemplateColumns: { xs: "1fr", sm: "none" },
                        gap: 2.5,
                        overflowX: { xs: "visible", sm: "auto" },
                        py: 1,
                        pb: 1.5,
                        scrollSnapType: { xs: "none", sm: "x mandatory" },
                      }}
                    >
                      {items.map((product) => (
                        <Box
                          key={product.id}
                          sx={{
                            scrollSnapAlign: { xs: "unset", sm: "start" },
                            width: { xs: "100%", sm: "auto" },
                          }}
                        >
                          <ProductCard
                            isCompared={compareIds.includes(product.id)}
                            isFavorite={favoriteIds.includes(product.id)}
                            onCompareToggle={onCompareToggle}
                            onFavoriteToggle={onFavoriteToggle}
                            onShare={(item) => onShare(`${window.location.origin}/item/${item.id}`)}
                            product={product}
                          />
                        </Box>
                      ))}
                    </Box>
                  </Box>
                ))}
              </Stack>
            ) : (
              <Box
                sx={{
                  p: 4,
                  borderRadius: "24px",
                  border: "1px dashed",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                  textAlign: "center",
                }}
              >
                <Typography variant="h4">No products match your current filters</Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  Try a broader search or reset the active category and sort options.
                </Typography>
              </Box>
            )}
          </Box>
        </Stack>
      </Container>
    </Stack>
  );
};

export default Home;
