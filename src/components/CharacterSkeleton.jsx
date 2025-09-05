import { Grid, Card, CardContent, Box, Skeleton } from "@mui/material";

const CharacterSkeleton = ({ count = 8 }) => {
  const renderSkeletonCard = () => (
    <Card
      sx={{
        height: "100%",
        minWidth: "300px",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Character Header Skeleton */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Skeleton variant="circular" width={40} height={40} sx={{ mr: 1 }} />
          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant="text" width="80%" height={24} />
            <Skeleton variant="text" width="60%" height={16} />
          </Box>
          <Skeleton variant="circular" width={32} height={32} />
        </Box>

        {/* Character Details Skeleton */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Skeleton variant="text" width="30%" height={16} />
            <Skeleton
              variant="rectangular"
              width="40%"
              height={24}
              sx={{ borderRadius: 1 }}
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Skeleton variant="text" width="30%" height={16} />
            <Skeleton
              variant="rectangular"
              width="40%"
              height={24}
              sx={{ borderRadius: 1 }}
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Skeleton variant="text" width="30%" height={16} />
            <Skeleton variant="text" width="40%" height={16} />
          </Box>
        </Box>

        {/* Action Button Skeleton */}
        <Skeleton
          variant="rectangular"
          width="100%"
          height={36}
          sx={{ borderRadius: 1, mt: "auto" }}
        />
      </CardContent>
    </Card>
  );

  return (
    <>
      {" "}
      {Array.from({ length: count }).map((_, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          {renderSkeletonCard()}
        </Grid>
      ))}
    </>
  );
};

export default CharacterSkeleton;
