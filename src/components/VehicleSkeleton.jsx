import {
  Grid,
  Card,
  CardContent,
  Box,
  Skeleton
} from '@mui/material';

const VehicleSkeleton = ({ count = 6 }) => {
  const renderSkeletonCard = () => (
    <Card
      sx={{
        height: '100%',
        minidth: "300px",
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
      }}
    >
      <CardContent sx={{ p: 2 }}>
        {/* Vehicle Header Skeleton */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Skeleton
            variant="rectangular"
            width={32}
            height={32}
            sx={{ mr: 1.5, borderRadius: 1 }}
          />
          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant="text" width="80%" height={24} />
            <Skeleton variant="text" width="60%" height={16} />
          </Box>
        </Box>

        {/* Vehicle Details Skeleton */}
        <Box sx={{ space: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Skeleton variant="text" width="30%" height={16} />
            <Skeleton variant="rectangular" width="40%" height={24} sx={{ borderRadius: 1 }} />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Skeleton variant="text" width="30%" height={16} />
            <Skeleton variant="text" width="60%" height={16} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Grid container spacing={2}>
      {Array.from({ length: count }).map((_, index) => (
        <Grid item xs={12} sm={6} key={index}>
          {renderSkeletonCard()}
        </Grid>
      ))}
    </Grid>
  );
};

export default VehicleSkeleton;
