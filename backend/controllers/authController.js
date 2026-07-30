const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'smarthome_super_secret_jwt_key_2026!',
    {
      expiresIn: process.env.JWT_EXPIRE || '30d'
    }
  );
};

// ================= REGISTER =================
exports.register = async (req, res, next) => {
  try {
    console.log("======================================");
    console.log("1. REGISTER API CALLED");
    console.log("Request Body:", req.body);

    const { name, email, password, role, phone } = req.body;

    console.log("2. Checking if user already exists...");

    const userExists = await User.findOne({ email });

    if (userExists) {
      console.log("User already exists!");

      return res.status(400).json({
        success: false,
        message: "User with this email already exists"
      });
    }

    console.log("3. Creating user...");

    const assignedRole =
      role === "Admin" ? "Resident" : (role || "Resident");

    const user = await User.create({
      name,
      email,
      password,
      role: assignedRole,
      phone
    });

    console.log("4. User Created Successfully");
    console.log(user);

    console.log("5. Creating Audit Log...");

    await AuditLog.create({
      user: user._id,
      userName: user.name,
      userRole: user.role,
      action: "USER_REGISTERED",
      category: "SECURITY",
      details: `New ${user.role} user registered: ${user.email}`
    });

    console.log("6. Audit Log Created");

    console.log("7. Generating JWT Token");

    const token = generateToken(user._id, user.role);

    console.log("8. Registration Successful");
    console.log("======================================");

    res.status(201).json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        profilePicture: user.profilePicture,
        subscriptionTier: user.subscriptionTier,
        securityPreferences: user.securityPreferences
      }
    });

  } catch (error) {
    console.error("======================================");
    console.error("REGISTER ERROR");
    console.error(error);
    console.error("======================================");
    next(error);
  }
};

// ================= LOGIN =================
exports.login = async (req, res, next) => {
  try {
    console.log("LOGIN REQUEST:", req.body);

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    await AuditLog.create({
      user: user._id,
      userName: user.name,
      userRole: user.role,
      action: "USER_LOGIN",
      category: "SECURITY",
      details: `${user.name} logged into dashboard`
    });

    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        profilePicture: user.profilePicture,
        subscriptionTier: user.subscriptionTier,
        securityPreferences: user.securityPreferences
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    next(error);
  }
};

// ================= GET CURRENT USER =================
exports.getMe = async (req, res, next) => {
  try {
    console.log("GET ME API");

    const user = await User.findById(req.user._id).select("-password");

    res.json({
      success: true,
      user
    });

  } catch (error) {
    console.error(error);
    next(error);
  }
};

// ================= UPDATE PROFILE =================
exports.updateProfile = async (req, res, next) => {
  try {

    console.log("UPDATE PROFILE API");

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.name = req.body.name || user.name;
    user.phone = req.body.phone || user.phone;
    user.profilePicture =
      req.body.profilePicture || user.profilePicture;

    if (req.body.securityPreferences) {
      user.securityPreferences = {
        ...user.securityPreferences,
        ...req.body.securityPreferences
      };
    }

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    await AuditLog.create({
      user: user._id,
      userName: user.name,
      userRole: user.role,
      action: "PROFILE_UPDATED",
      category: "SECURITY",
      details: `${user.name} updated profile`
    });

    res.json({
      success: true,
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        phone: updatedUser.phone,
        profilePicture: updatedUser.profilePicture,
        subscriptionTier: updatedUser.subscriptionTier,
        securityPreferences: updatedUser.securityPreferences
      }
    });

  } catch (error) {
    console.error(error);
    next(error);
  }
};