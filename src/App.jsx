import { lazy, Suspense, useMemo, useState } from "react";
import {
  Alert,
  Box,
  CssBaseline,
  Snackbar,
  ThemeProvider,
} from "@mui/material";
import { Route, Routes } from "react-router-dom";
import CompareDrawer from "./components/CompareDrawer";
import Navbar from "./components/Navbar";
import PageLoader from "./components/PageLoader";
import ScrollToTopFab from "./components/ScrollToTopFab";
import ScrollReset from "./components/ScrollReset";
import { catalogData } from "./data/catalogData";
import { createAppTheme } from "./theme";
import {
  copyToClipboard,
  storageKeys,
  usePersistentState,
} from "./utils/helpers";

const Home = lazy(() => import("./pages/Home"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));

const App = () => {
  const [mode, setMode] = usePersistentState(storageKeys.themeMode, "dark");
  const [favorites, setFavorites] = usePersistentState(storageKeys.favorites, []);
  const [compareIds, setCompareIds] = usePersistentState(storageKeys.compare, []);
  const [recentlyViewed, setRecentlyViewed] = usePersistentState(
    storageKeys.recent,
    []
  );
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [toast, setToast] = useState({ open: false, message: "", severity: "info" });

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const compareProducts = useMemo(
    () => catalogData.filter((item) => compareIds.includes(item.id)),
    [compareIds]
  );

  const recentProducts = useMemo(
    () =>
      recentlyViewed
        .map((id) => catalogData.find((item) => item.id === id))
        .filter(Boolean),
    [recentlyViewed]
  );

  const showToast = (message, severity = "info") => {
    setToast({ open: true, message, severity });
  };

  const handleThemeToggle = () => {
    setMode((currentMode) => (currentMode === "dark" ? "light" : "dark"));
  };

  const handleFavoriteToggle = (productId) => {
    setFavorites((currentFavorites) => {
      const isFavorite = currentFavorites.includes(productId);
      showToast(
        isFavorite ? "Removed from favorites" : "Added to favorites",
        "success"
      );
      return isFavorite
        ? currentFavorites.filter((id) => id !== productId)
        : [...currentFavorites, productId];
    });
  };

  const handleCompareToggle = (productId) => {
    setCompareIds((currentCompareIds) => {
      const alreadySelected = currentCompareIds.includes(productId);

      if (alreadySelected) {
        showToast("Removed from compare", "info");
        return currentCompareIds.filter((id) => id !== productId);
      }

      if (currentCompareIds.length >= 4) {
        showToast("Compare drawer supports up to 4 products at a time", "warning");
        return currentCompareIds;
      }

      setIsCompareOpen(true);
      showToast("Added to compare", "success");
      return [...currentCompareIds, productId];
    });
  };

  const handleClearCompare = () => {
    setCompareIds([]);
    showToast("Compare list cleared", "info");
  };

  const handleRecentlyViewed = (productId) => {
    setRecentlyViewed((currentRecent) => [
      productId,
      ...currentRecent.filter((id) => id !== productId),
    ].slice(0, 6));
  };

  const handleShare = async (value) => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Dynamic Product Catalog", url: value });
        showToast("Share sheet opened", "success");
        return;
      }

      await copyToClipboard(value);
      showToast("Link copied to clipboard", "success");
    } catch {
      showToast("Sharing was cancelled or unavailable", "info");
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ScrollReset />
      <Navbar
        compareCount={compareIds.length}
        favoriteCount={favorites.length}
        isDarkMode={mode === "dark"}
        onCompareOpen={() => setIsCompareOpen(true)}
        onThemeToggle={handleThemeToggle}
      />

      <Box component="main" sx={{ minHeight: "100vh", px: { xs: 2, md: 3 }, pb: 8 }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  compareIds={compareIds}
                  favoriteIds={favorites}
                  onCompareToggle={handleCompareToggle}
                  onFavoriteToggle={handleFavoriteToggle}
                  onShare={handleShare}
                  products={catalogData}
                  recentProducts={recentProducts}
                />
              }
            />
            <Route
              path="/item/:id"
              element={
                <ProductDetail
                  compareIds={compareIds}
                  favoriteIds={favorites}
                  onCompareToggle={handleCompareToggle}
                  onFavoriteToggle={handleFavoriteToggle}
                  onMarkViewed={handleRecentlyViewed}
                  onShare={handleShare}
                  products={catalogData}
                />
              }
            />
          </Routes>
        </Suspense>
      </Box>

      <CompareDrawer
        favoriteIds={favorites}
        onClearCompare={handleClearCompare}
        onClose={() => setIsCompareOpen(false)}
        onCompareToggle={handleCompareToggle}
        onFavoriteToggle={handleFavoriteToggle}
        open={isCompareOpen}
        products={compareProducts}
      />

      <ScrollToTopFab />

      <Snackbar
        autoHideDuration={2600}
        onClose={() => setToast((currentToast) => ({ ...currentToast, open: false }))}
        open={toast.open}
      >
        <Alert severity={toast.severity} variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
};

export default App;
