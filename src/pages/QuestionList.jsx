
import React from 'react';
import { Link } from 'react-router-dom';
import { questions } from '../questions';
import { List, ListItem, ListItemText, Typography, Container, Box } from '@mui/material';

const QuestionList = () => {
  return (
    <Container>
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Frontend System Design Practice
        </Typography>
        {Object.keys(questions).map((category) => (
          <div key={category}>
            <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 2 }}>
              {category.charAt(0).toUpperCase() + category.slice(1).replace(/_/g, ' ')}
            </Typography>
            <List>
              {questions[category].map((question) => (
                <ListItem button component={Link} to={`/question/${question.id}`} key={question.id}>
                  <ListItemText primary={question.name} />
                </ListItem>
              ))}
            </List>
          </div>
        ))}
      </Box>
    </Container>
  );
};

export default QuestionList;
