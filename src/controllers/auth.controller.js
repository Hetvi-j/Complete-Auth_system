import { pool } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/sendEmail.js";

// register controller
export const register = async (req, res) => {
  
  try {
    const { email, password, username } = req.body;
   
    const userExists = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userExists.rows.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationToken = jwt.sign(
      { email },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: "1d" }
    );

    const newUser = await pool.query(
      `INSERT INTO users (email, password, verification_token, username)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [email, hashedPassword, verificationToken, username]
    );

    const verifyLink = `http://localhost:3000/verify-email`;

    await sendEmail(
      email,
      "Verify your account",
      `<h2>Welcome ${username}</h2>
       <p>Click below to verify your email:</p>
       <a href="${verifyLink}">Verify Email</a>
       <p>This link will take you to a secure verification page.</p>`
    );

    res.cookie("verificationToken", verificationToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000
    });

    res.status(201).json({
      message: "User registered successfully. Please verify your email.",
      user: { email: newUser.rows[0].email, username: newUser.rows[0].username }
    });

  } catch (error) {
  console.error("Error:", error.message);
  res.status(500).json({ message: "Server error" });
}
};

// login controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = userResult.rows[0];

    if (!user.email_verified) {
      return res.status(403).json({ message: "Please verify your email first" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const generateAccessToken = (user) => {
      return jwt.sign(
        { id: user.id, email: user.email, role:user.role},
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: "1h" }
      );
    };

    const generateRefreshToken = (user) => {
      return jwt.sign(
        { id: user.id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
      );
    };

    delete user.password;

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.cookie("refreshToken", refreshToken, {
       httpOnly: true,
       secure: false, 
       sameSite: "strict"
    });

    res.json({
       message: "Login successful",
       accessToken,
       user
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

// verifyEmail controller - now uses POST body instead of URL token
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.body;
    const cookieToken = req.cookies.verificationToken;

    const verificationToken = token || cookieToken;

    if (!verificationToken) {
      return res.status(400).json({ message: "Verification token not provided" });
    }

    const decoded = jwt.verify(verificationToken, process.env.JWT_ACCESS_SECRET);

    await pool.query(
      "UPDATE users SET email_verified = true, verification_token = NULL WHERE email = $1",
      [decoded.email]
    );

    res.clearCookie("verificationToken");
    res.json({ message: "Email verified successfully" });

  } catch (err) {
    res.status(400).json({ message: "Invalid or expired token" });
  }
};

// forgot password

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const resetToken = jwt.sign(
      { email },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: "1h" }
    );

    await pool.query(
      "UPDATE users SET reset_token = $1 WHERE email = $2",
      [resetToken, email]
    );

    const resetLink = `http://localhost:3000/reset-password`;

    await sendEmail(
      email,
      "Reset Password",
      `<h2>Reset Password</h2>
       <p>Click below to reset your password:</p>
       <a href="${resetLink}">Reset Password</a>
       <p>This link is valid for 30 minutes.</p>`
    );

    res.cookie("resetToken", resetToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 30 * 60 * 1000
    });

    res.json({ message: "Reset link sent to email" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// // reset password - now uses POST body instead of URL token
// export const resetPassword = async (req, res) => {
//   try {
//     const { token, password } = req.body;
//     const cookieToken = req.cookies.resetToken;

//     const resetToken = token || cookieToken;

//     if (!resetToken) {
//       return res.status(400).json({ message: "Reset token not provided" });
//     }

//     const decoded = jwt.verify(resetToken, process.env.JWT_ACCESS_SECRET);

//     const hashedPassword = await bcrypt.hash(password, 10);

//     await pool.query(
//       "UPDATE users SET password = $1, reset_token = NULL WHERE email = $2",
//       [hashedPassword, decoded.email]
//     );

//     res.clearCookie("resetToken");
    
//     res.json({ message: "Password reset successful" });

//   } catch (error) {
//     res.status(400).json({ message: "Invalid or expired token" });
//   }
// };
// reset password - now uses POST body instead of URL token
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    const cookieToken = req.cookies.resetToken;

    const resetToken = token || cookieToken;

    if (!resetToken) {
      return res.status(400).json({ message: "Reset token not provided" });
    }

    const decoded = jwt.verify(resetToken, process.env.JWT_ACCESS_SECRET);

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "UPDATE users SET password = $1, reset_token = NULL WHERE email = $2",
      [hashedPassword, decoded.email]
    );

    res.clearCookie("resetToken");

    res.json({ message: "Password reset successful" });

  } catch (error) {
    res.status(400).json({ message: "Invalid or expired token" });
  }
};
// Logout controller

export const logout = (req, res) => {
  try {
    res.clearCookie("refreshToken");

    res.json({ message: "Logged out successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};