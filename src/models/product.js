import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [120, "Product name can't be more than 120 characters"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price can't be negative"],
    },
    image: {
      type: String,
      required: [true, "Product image URL is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description can't be more than 1000 characters"],
      default: "",
    },
    category: {
      type: String,
      trim: true,
      enum: ["cpu", "gpu", "motherboard", "ram", "storage", "cooling", "psu", "case", "other"],
      default: "other",
    },
    brand: {
      type: String,
      trim: true,
      default: "",
    },
    stock: {
      type: Number,
      min: [0, "Stock can't be negative"],
      default: 0,
    },
    specs: {
      // free-form key/value technical spec sheet, e.g. { "هسته": "8", "فرکانس پایه": "3.6GHz" }
      type: Map,
      of: String,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

export default Product;
