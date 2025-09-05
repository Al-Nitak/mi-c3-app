import {
  Box,
  Button,
  Typography,
  useMediaQuery
} from '@mui/material';
import {
  NavigateBefore,
  NavigateNext,
  FirstPage,
  LastPage
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchCharacters } from '../store/slices/charactersSlice';

const Pagination = () => {
  const dispatch = useAppDispatch();
  const { currentPage, totalPages, hasNextPage, hasPreviousPage, totalCount } = useAppSelector(state => state.characters);
  const { searchTerm } = useAppSelector(state => state.characters);
  const isMobile = useMediaQuery('(max-width:600px)');

  const handlePageChange = (page) => {
    dispatch(fetchCharacters({ search: searchTerm, page }));
  };

  const handleFirstPage = () => {
    handlePageChange(1);
  };

  const handlePreviousPage = () => {
    if (hasPreviousPage) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (hasNextPage) {
      handlePageChange(currentPage + 1);
    }
  };

  const handleLastPage = () => {
    handlePageChange(totalPages);
  };

  // Don't show pagination if there's only one page or no results
  if (totalPages <= 1 || totalCount === 0) {
    return null;
  }

  // Calculate page range to display
  const getPageRange = () => {
    const delta = isMobile ? 1 : 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const pageRange = getPageRange();

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      py: 3,
      borderTop: 1,
      borderColor: 'divider',
      mt: 4
    }}>
      {/* Page Info */}
      <Typography variant="body2" color="text.secondary">
        Page {currentPage} of {totalPages} • {totalCount} total characters
      </Typography>

      {/* Pagination Controls */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        {/* First Page Button */}
        <Button
          variant="outlined"
          size="small"
          onClick={handleFirstPage}
          disabled={!hasPreviousPage}
          startIcon={<FirstPage />}
          sx={{ minWidth: 'auto' }}
        >
          {!isMobile && 'First'}
        </Button>

        {/* Previous Page Button */}
        <Button
          variant="outlined"
          size="small"
          onClick={handlePreviousPage}
          disabled={!hasPreviousPage}
          startIcon={<NavigateBefore />}
          sx={{ minWidth: 'auto' }}
        >
          {!isMobile && 'Previous'}
        </Button>

        {/* Page Numbers */}
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {pageRange.map((page, index) => (
            <Box key={index}>
              {page === '...' ? (
                <Typography
                  variant="body2"
                  sx={{
                    px: 1,
                    py: 0.5,
                    color: 'text.secondary',
                    userSelect: 'none'
                  }}
                >
                  ...
                </Typography>
              ) : (
                <Button
                  variant={page === currentPage ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => handlePageChange(page)}
                  sx={{
                    minWidth: '40px',
                    height: '32px',
                    px: 1
                  }}
                >
                  {page}
                </Button>
              )}
            </Box>
          ))}
        </Box>

        {/* Next Page Button */}
        <Button
          variant="outlined"
          size="small"
          onClick={handleNextPage}
          disabled={!hasNextPage}
          endIcon={<NavigateNext />}
          sx={{ minWidth: 'auto' }}
        >
          {!isMobile && 'Next'}
        </Button>

        {/* Last Page Button */}
        <Button
          variant="outlined"
          size="small"
          onClick={handleLastPage}
          disabled={!hasNextPage}
          endIcon={<LastPage />}
          sx={{ minWidth: 'auto' }}
        >
          {!isMobile && 'Last'}
        </Button>
      </Box>
    </Box>
  );
};

export default Pagination;

