const path    = require("path")
const webpack = require("webpack")

module.exports = {
  mode: process.env.NODE_ENV === "production"
    ? "production"
    : "development",
  devtool: "source-map",
  entry: {
    application: "./app/javascript/application.js"
  },
  output: {
    filename: "[name].js",
    sourceMapFilename: "[file].map",
    chunkFormat: "module",
    path: path.resolve(__dirname, "app/assets/builds"),
  },
  resolve: {
    alias: {
      // all plugins should accept the same jQuery instance
      jquery: require.resolve("jquery"),
    },
  },
  plugins: [
    new webpack.optimize.LimitChunkCountPlugin({
      maxChunks: 1
    }),
    new webpack.ProvidePlugin({
      $: "jquery",
      jQuery: "jquery",

      // for old wiles which access specifically for window.$
      "window.$": "jquery",
      "window.jQuery": "jquery",
    }),
  ],
}
