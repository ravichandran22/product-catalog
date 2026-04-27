import { alpha } from "@mui/material/styles";
import { Box, Button, Container, MenuItem, Stack, TextField } from "@mui/material";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SearchBar from "./SearchBar";

const FilterBar = ({
  categories,
  onCategoryChange,
  onReset,
  onSearchChange,
  onSortChange,
  searchValue,
  selectedCategory,
  sortValue,
}) => (
  <Container
    maxWidth="xl"
    sx={{
      mt: { xs: 3, md: 5 },
      pt: 1,
      pb: 1.5,
      position: { xs: "static", md: "sticky" },
      top: 80,
      zIndex: 11,
      background: (theme) =>
        `linear-gradient(180deg, ${alpha(theme.palette.background.default, 0.96)} 0%, ${alpha(
          theme.palette.background.default,
          0.82
        )} 70%, transparent 100%)`,
      backdropFilter: "blur(18px)",
    }}
  >
    <Box
      sx={{
        p: { xs: 1.5, md: 2.25 },
        borderRadius: "24px",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: (theme) => alpha(theme.palette.background.paper, 0.92),
        boxShadow: (theme) =>
          theme.palette.mode === "light"
            ? "0 20px 44px rgba(15, 23, 42, 0.08)"
            : "0 20px 44px rgba(2, 6, 23, 0.32)",
      }}
    >
      <Stack
        alignItems={{ xs: "stretch", lg: "center" }}
        direction={{ xs: "column", lg: "row" }}
        spacing={{ xs: 1.25, md: 1.5 }}
      >
        <SearchBar
          onChange={onSearchChange}
          placeholder="Search across product names and specs"
          value={searchValue}
        />
        <TextField
          onChange={(event) => onCategoryChange(event.target.value)}
          select
          sx={{
            minWidth: { xs: "100%", md: 190 },
            "& .MuiOutlinedInput-root": {
              color: "text.primary",
              minHeight: 56,
              borderRadius: "18px",
              bgcolor: (theme) =>
                theme.palette.mode === "light"
                  ? alpha("#FFFFFF", 0.96)
                  : alpha("#0F172A", 0.88),
              "& fieldset": {
                borderColor: "divider",
              },
            },
            "& .MuiSelect-icon": {
              color: "text.secondary",
            },
          }}
          value={selectedCategory}
        >
          <MenuItem value="All">All categories</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category} value={category}>
              {category}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          onChange={(event) => onSortChange(event.target.value)}
          select
          sx={{
            minWidth: { xs: "100%", md: 160 },
            "& .MuiOutlinedInput-root": {
              color: "text.primary",
              minHeight: 56,
              borderRadius: "18px",
              bgcolor: (theme) =>
                theme.palette.mode === "light"
                  ? alpha("#FFFFFF", 0.96)
                  : alpha("#0F172A", 0.88),
              "& fieldset": {
                borderColor: "divider",
              },
            },
            "& .MuiSelect-icon": {
              color: "text.secondary",
            },
          }}
          value={sortValue}
        >
          <MenuItem value="az">Sort A-Z</MenuItem>
          <MenuItem value="za">Sort Z-A</MenuItem>
        </TextField>
        <Button
          onClick={onReset}
          startIcon={<RestartAltRoundedIcon />}
          sx={{ minWidth: { xs: "100%", lg: 146 }, minHeight: 56 }}
          variant="outlined"
        >
          Reset filters
        </Button>
      </Stack>
    </Box>
  </Container>
);

export default FilterBar;
