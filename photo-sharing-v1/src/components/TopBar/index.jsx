import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

function TopBar() {
  const location = useLocation();
  const path = location.pathname;
  let contextText = "";

  // Logic để xác định "ngữ cảnh" đang hiển thị gì
  if (path.includes("/users/")) {
    const userId = path.split("/").pop();
    const user = models.userModel(userId);
    if (user) contextText = `${user.first_name} ${user.last_name}`;
  } else if (path.includes("/photos/")) {
    const userId = path.split("/").pop();
    const user = models.userModel(userId);
    if (user) contextText = `Photos of ${user.first_name} ${user.last_name}`;
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        {/* Bên trái: Tên của Huy */}
        <Typography variant="h5" color="inherit" sx={{ flexGrow: 1 }}>
          Đỗ Hoàng Huy - B23DCVT204
        </Typography>

        {/* Bên phải: Ngữ cảnh của ứng dụng */}
        <Typography variant="h5" color="inherit">
          {contextText}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;