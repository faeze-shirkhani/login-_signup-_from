import { db } from "./connection.js";
import { DataTypes } from "sequelize";
import bcrypt from "bcrypt"

const User = db.define("users", {
  name: {
    type: DataTypes.STRING(30),
    allowNull: false,
    unique : true
  },
  email: {
    type: DataTypes.STRING(30),
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isStrongPassword(value) {
        const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if (!regex.test(value)) {
          throw new Error(
            "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character."
          );
        }
      },
    },
  },
});

// hash before saving
User.beforeCreate(async (user) =>{
    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(user.password, salt)
})

export default User