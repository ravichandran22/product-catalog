import {
  AppBar,
  Badge,
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({
  compareCount,
  favoriteCount,
  isDarkMode,
  onCompareOpen,
  onThemeToggle,
}) => {
  const location = useLocation();

  return (
    <AppBar position="sticky">
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 82, gap: 2 }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            sx={{ flexGrow: 1 }}
          >
            <Button
              color="inherit"
              component={Link}
              startIcon={<AutoAwesomeRoundedIcon />}
              sx={{
                borderRadius: 999,
                px: { xs: 1.25, sm: 1.5 },
                py: 1,
                bgcolor: "background.paper",
                fontSize: { xs: "0.9rem", sm: "1rem" },
                whiteSpace: "nowrap",
              }}
              to="/"
            >
              Dynamic Product Catalog
            </Button>
          </Box>

          <Stack
            alignItems="center"
            direction="row"
            spacing={1}
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            <Chip
              icon={<FavoriteRoundedIcon />}
              label={`${favoriteCount} favorites`}
              variant="outlined"
            />
            <Chip
              icon={<CompareArrowsRoundedIcon />}
              label={`${compareCount} compare`}
              variant="outlined"
            />
            {location.pathname !== "/" && (
              <Typography color="text.secondary" variant="body2">
                Recruiter-ready catalog experience
              </Typography>
            )}
          </Stack>

          <IconButton color="inherit" onClick={onThemeToggle} size="small">
            {isDarkMode ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
          </IconButton>

          <IconButton color="inherit" onClick={onCompareOpen} size="small">
            <Badge badgeContent={compareCount} color="secondary">
              <CompareArrowsRoundedIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
