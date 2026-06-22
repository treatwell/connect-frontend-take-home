const path = require("node:path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

/** @param {{ mode?: "development" | "production" }} _env */
module.exports = (_env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    devtool: isProduction ? "source-map" : "eval-cheap-module-source-map",
    entry: path.resolve(__dirname, "src/index.tsx"),
    output: {
      clean: true,
      filename: isProduction ? "[name].[contenthash].js" : "[name].js",
      path: path.resolve(__dirname, "dist"),
      publicPath: "/",
    },
    resolve: {
      extensions: [".tsx", ".ts", ".js"],
    },
    module: {
      rules: [
        {
          test: /\.[jt]sx?$/,
          exclude: /node_modules/,
          loader: "esbuild-loader",
          options: {
            loader: "tsx",
            target: "es2022",
          },
        },
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"],
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, "public/index.html"),
      }),
    ],
    devServer: {
      historyApiFallback: true,
      hot: true,
      open: false,
      port: 5004,
      static: {
        directory: path.resolve(__dirname, "public"),
      },
    },
    optimization: {
      minimizer: [
        new (require("esbuild-loader").EsbuildPlugin)({
          target: "es2022",
        }),
      ],
    },
  };
};
