# Define base project folders
$backend = "kantingo-backend"
$frontend = "kantingo-frontend"

# Create backend folder structure
New-Item -ItemType Directory -Path "$backend/config" -Force
New-Item -ItemType Directory -Path "$backend/controllers" -Force
New-Item -ItemType Directory -Path "$backend/models" -Force
New-Item -ItemType Directory -Path "$backend/routes" -Force

# Create backend files
New-Item -ItemType File -Path "$backend/config/db.js" -Force
New-Item -ItemType File -Path "$backend/controllers/authController.js" -Force
New-Item -ItemType File -Path "$backend/controllers/orderController.js" -Force
New-Item -ItemType File -Path "$backend/models/User.js" -Force
New-Item -ItemType File -Path "$backend/models/MenuItem.js" -Force
New-Item -ItemType File -Path "$backend/models/Order.js" -Force
New-Item -ItemType File -Path "$backend/routes/authRoutes.js" -Force
New-Item -ItemType File -Path "$backend/routes/orderRoutes.js" -Force
New-Item -ItemType File -Path "$backend/.env" -Force
New-Item -ItemType File -Path "$backend/.gitignore" -Force
New-Item -ItemType File -Path "$backend/package.json" -Force
New-Item -ItemType File -Path "$backend/server.js" -Force

# Create frontend folder structure
New-Item -ItemType Directory -Path "$frontend/api" -Force
New-Item -ItemType Directory -Path "$frontend/components/common" -Force
New-Item -ItemType Directory -Path "$frontend/components/menu" -Force
New-Item -ItemType Directory -Path "$frontend/navigation" -Force
New-Item -ItemType Directory -Path "$frontend/screens/Auth" -Force
New-Item -ItemType Directory -Path "$frontend/screens/Employee" -Force
New-Item -ItemType Directory -Path "$frontend/screens/OfficeBoy" -Force
New-Item -ItemType Directory -Path "$frontend/state" -Force

# Create frontend files
New-Item -ItemType File -Path "$frontend/api/apiService.js" -Force
New-Item -ItemType File -Path "$frontend/components/menu/MenuItem.js" -Force
New-Item -ItemType File -Path "$frontend/components/menu/MenuList.js" -Force
New-Item -ItemType File -Path "$frontend/navigation/AppNavigator.js" -Force
New-Item -ItemType File -Path "$frontend/screens/Auth/LoginScreen.js" -Force
New-Item -ItemType File -Path "$frontend/screens/Auth/RegisterScreen.js" -Force
New-Item -ItemType File -Path "$frontend/screens/Employee/MenuScreen.js" -Force
New-Item -ItemType File -Path "$frontend/screens/Employee/OrderStatusScreen.js" -Force
New-Item -ItemType File -Path "$frontend/screens/OfficeBoy/DashboardScreen.js" -Force
New-Item -ItemType File -Path "$frontend/App.js" -Force
New-Item -ItemType File -Path "$frontend/package.json" -Force
