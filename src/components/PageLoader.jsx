import { Box, Container, Skeleton, Stack } from "@mui/material";

const PageLoader = () => (
  <Container maxWidth="xl" sx={{ py: 6 }}>
    <Stack spacing={3}>
      <Skeleton height={220} sx={{ borderRadius: "32px" }} variant="rounded" />
      <Skeleton height={88} sx={{ borderRadius: "24px" }} variant="rounded" />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
            xl: "repeat(3, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {[...Array.from({ length: 6 })].map((_, index) => (
          <Skeleton key={index} height={360} sx={{ borderRadius: "24px" }} variant="rounded" />
        ))}
      </Box>
    </Stack>
  </Container>
);

export default PageLoader;
