
import React, { lazy, Suspense } from 'react';
import { useParams } from 'react-router-dom';
import { questions } from '../questions';
import { Typography, Container, Box } from '@mui/material';

const solutionComponents = {
  accordion: lazy(() => import('../solutions/Accordion')),
  autocomplete:lazy(() => import('../solutions/AutoComplete')),
  pagination:lazy(()=>import('../solutions/Pagination')),
  starrating:lazy(()=>import('../solutions/StarRating')),
  otp:lazy(()=> import('../solutions/Otp'))
};

const QuestionPage = () => {
  const { id } = useParams();
  const question = Object.values(questions)
    .flat()
    .find((q) => q.id === id);

  const SolutionComponent = solutionComponents[id];

  return (
    <Container>
      <Box sx={{ my: 4 }}>
        {question ? (
          <>
            <Typography variant="h4" component="h1" gutterBottom>
              {question.name}
            </Typography>
            {SolutionComponent ? (
              <Suspense fallback={<div>Loading solution...</div>}>
                <SolutionComponent />
              </Suspense>
            ) : (
              <Typography variant="body1">
                No solution available for this question yet.
              </Typography>
            )}
          </>
        ) : (
          <Typography variant="h4" component="h1" gutterBottom>
            Question not found
          </Typography>
        )}
      </Box>
    </Container>
  );
};

export default QuestionPage;
