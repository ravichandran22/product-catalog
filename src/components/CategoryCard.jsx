import { Box, Card, CardActionArea, CardContent, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";

const CategoryCard = ({ active, count, description, icon, onClick, title }) => (
  <Box
    component={motion.div}
    whileHover={{ y: -6, scale: 1.01 }}
    whileTap={{ scale: 0.99 }}
  >
    <Card
      sx={{
        minWidth: 250,
        background: active
          ? "linear-gradient(135deg, rgba(99,102,241,0.28), rgba(6,182,212,0.18))"
          : "background.paper",
        borderColor: active ? "primary.main" : "divider",
      }}
    >
      <CardActionArea onClick={onClick} sx={{ height: "100%" }}>
        <CardContent>
          <Stack spacing={1.5}>
            <Stack alignItems="center" direction="row" justifyContent="space-between">
              {icon}
              <Typography color="text.secondary" variant="body2">
                {count} items
              </Typography>
            </Stack>
            <Typography variant="h4">{title}</Typography>
            <Typography color="text.secondary" variant="body2">
              {description}
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  </Box>
);

export default CategoryCard;
