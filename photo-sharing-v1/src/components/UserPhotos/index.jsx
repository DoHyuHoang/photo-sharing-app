import React from "react";
import { Typography, Card, CardHeader, CardMedia, CardContent, Divider, Box } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models"; 
import "./styles.css";

function UserPhotos() {
  const params = useParams();

  const photos = models.photoOfUserModel(params.userId);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>Kho ảnh</Typography>

      {photos.map((photo) => (
        <Card key={photo._id} sx={{ mb: 4, border: '1px solid #ddd' }}>
          <CardHeader 
            title={`Ngày đăng: ${new Date(photo.date_time).toLocaleString()}`} 
          />
         <CardMedia
              component="img"
              image={`/images/${photo.file_name}`} 
              alt="User photo"
              sx={{ width: '100%', height: 'auto' }}
         />

          <CardContent>
            <Typography variant="h6" color="primary" sx={{ mt: 1 }}>Bình luận:</Typography>
            {photo.comments ? photo.comments.map((c) => (
              <Box key={c._id} sx={{ mt: 2, mb: 1, pl: 2, borderLeft: '3px solid #1976d2' }}>
                <Divider sx={{ mb: 1 }} />
                <Typography variant="subtitle2">
                  <Link to={`/users/${c.user._id}`} style={{ fontWeight: 'bold', textDecoration: 'none', color: '#1976d2' }}>
                    {`${c.user.first_name} ${c.user.last_name}`}
                  </Link>
                  <span style={{ color: 'gray', marginLeft: '10px', fontSize: '0.8rem' }}>
                    {new Date(c.date_time).toLocaleString()}
                  </span>
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  {c.comment}
                </Typography>
              </Box>
            )) : <Typography variant="body2">Chưa có bình luận.</Typography>}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;