import { Fab, Zoom, useScrollTrigger } from "@mui/material";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";

const ScrollToTopFab = () => {
  const visible = useScrollTrigger({
    disableHysteresis: true,
    threshold: 280,
  });

  return (
    <Zoom in={visible}>
      <Fab
        color="primary"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        sx={{ position: "fixed", right: 20, bottom: 20 }}
      >
        <KeyboardArrowUpRoundedIcon />
      </Fab>
    </Zoom>
  );
};

export default ScrollToTopFab;
