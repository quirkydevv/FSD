import mongoose from 'mongoose';

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://SGP__2:23dce018@cluster0.dz5mm.mongodb.net/Food-Delivery').then(() => console.log("DB Connected"));
}