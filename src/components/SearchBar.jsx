import { InputAdornment, TextField } from "@mui/material";
import { alpha } from "@mui/material/styles";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

const SearchBar = ({ fullWidth = true, onChange, placeholder, value }) => (
  <TextField
    fullWidth={fullWidth}
    onChange={(event) => onChange(event.target.value)}
    placeholder={placeholder}
    value={value}
    variant="outlined"
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <SearchRoundedIcon color="primary" />
        </InputAdornment>
      ),
    }}
    sx={{
      "& .MuiOutlinedInput-root": {
        bgcolor: (theme) =>
          theme.palette.mode === "light"
            ? alpha("#FFFFFF", 0.96)
            : alpha("#0F172A", 0.88),
        minHeight: 56,
        borderRadius: "20px",
        color: "text.primary",
        "& input::placeholder": {
          color: "text.secondary",
          opacity: 1,
        },
        "& fieldset": {
          borderColor: "divider",
        },
      },
      "& .MuiInputAdornment-root .MuiSvgIcon-root": {
        color: "primary.main",
      },
    }}
  />
);

export default SearchBar;
