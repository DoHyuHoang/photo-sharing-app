import React from "react";
import { Typography, Button, Box, Paper } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models"; // Cần import cái này để lấy data
import "./styles.css";

function UserDetail() {
    const params = useParams(); // Lấy userId từ URL
    const user = models.userModel(params.userId); // Tìm đúng người dùng trong data

    return (
        <Box sx={{ p: 2 }}>
            <Paper elevation={3} sx={{ p: 3 }}>
                {/* 1. Hiển thị Tên đầy đủ */}
                <Typography variant="h4" gutterBottom>
                    {user.first_name} {user.last_name}
                </Typography>

                {/* 2. Hiển thị Thông tin chi tiết */}
                <Typography variant="h6" color="textSecondary">
                    Vị trí: {user.location}
                </Typography>
                <Typography variant="h6" color="textSecondary">
                    Nghề nghiệp: {user.occupation}
                </Typography>
                
                <Typography variant="body1" sx={{ mt: 2, mb: 3 }}>
                    {user.description}
                </Typography>

                {/* 3. Nút bấm dẫn đến trang ảnh (Yêu cầu bắt buộc của Lab) */}
                <Button 
                    variant="contained" 
                    color="primary" 
                    component={Link} 
                    to={`/photos/${user._id}`}
                >
                    Xem ảnh của {user.first_name}
                </Button>
            </Paper>
        </Box>
    );
}

export default UserDetail;