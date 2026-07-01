"use server";
import connectMongoDB from "@/server/db/mongodb";
import User from "./UserModel";

export async function createUser(userData: { name: string; email: string; password: string }) {
  try {
    await connectMongoDB();
    const user = await User.create(userData);
    return {
      success: true, message: "Регистрация выполнена успешно", user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name
      }
    };
  } catch (error) {
    return { success: false, message: "Ошибка при регистрации" };
  }
}


export async function getUserByEmail(email: string | null) {
  try {
    await connectMongoDB();
    const user = await User.findOne({ email });

    if (!user) {
      return { success: false, message: "Пользователь не найден" };
    }

    return {
      success: true, message: "Пользователь найден", user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        password: user.password
      }
    };
  } catch (error) {
    return { success: false, message: "Пользователь не найден" };
  }
}


export async function getUserById(id: string | null) {

  try {
    await connectMongoDB();
    const user = await User.findOne({ _id: id });

    if (!user) {
      return { success: false, message: "Пользователь не найден" };
    }
    return { success: true, message: "Пользователь найден", user: user.toObject() };
  } catch (error) {
    return { success: false, message: "Пользователь не найден" };
  }
}