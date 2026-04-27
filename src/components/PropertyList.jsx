import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";

const PropertyList = ({ properties }) => (
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
      gap: 2,
    }}
  >
    {properties.map((property, index) => (
      <Box key={`${property.label}-${index}`}>
        <Card
          component={motion.div}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          sx={{ borderRadius: "22px" }}
        >
          <CardContent>
            <Stack spacing={0.75}>
              <Typography color="text.secondary" variant="body2">
                {property.label}
              </Typography>
              <Typography variant="h4">{property.value}</Typography>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    ))}
  </Box>
);

export default PropertyList;
