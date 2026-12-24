import { rspack } from '@rspack/core'

const isDev = process.env.NODE_ENV === 'development'

export default {
  devtool: isDev ? 'source-map' : false,
  optimization: {
    minimize: true,
    minimizer: [
      new rspack.SwcJsMinimizerRspackPlugin({
        minimizerOptions: {
          format: {
            comments: false,
          },
        },
      }),
    ],
  },
}
