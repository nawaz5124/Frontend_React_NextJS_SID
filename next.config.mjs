import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import WebpackObfuscator from 'webpack-obfuscator'; // Added for JS Obfuscation

// Simulate __dirname for ES modules
const __dirname = path.dirname(fileURLToPath(import.meta.url));

//  Toggle obfuscation/minification based on environment
const isProd = process.env.NEXT_PUBLIC_IS_PRODUCTION === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  //  Conditionally disable source maps in production
  productionBrowserSourceMaps: !isProd,

  //  Webpack configuration
  webpack: (config, { isServer }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@components': path.resolve(__dirname, 'src/components'),
      '@content': path.resolve(__dirname, 'src/content'),
      '@styles': path.resolve(__dirname, 'src/styles'),
      '@images': path.resolve(__dirname, 'public/images'),
    };

    if (isProd && !isServer) {
      //  TerserPlugin: Remove console logs
      config.optimization.minimize = true;
      config.optimization.minimizer = config.optimization.minimizer.map((plugin) => {
        if (plugin.constructor.name === 'TerserPlugin') {
          plugin.options.terserOptions.compress.drop_console = true;
        }
        return plugin;
      });

      //  Webpack Obfuscator: Obfuscate frontend JS
      config.plugins.push(
        new WebpackObfuscator(
          {
            rotateStringArray: true,
            stringArray: true,
            stringArrayThreshold: 0.75,
            compact: true,
            controlFlowFlattening: true,
            controlFlowFlatteningThreshold: 0.8,
            deadCodeInjection: true,
            deadCodeInjectionThreshold: 0.4,
            debugProtection: true,
            disableConsoleOutput: true,
            identifierNamesGenerator: 'hexadecimal',
            selfDefending: true,
            splitStrings: true,
            splitStringsChunkLength: 5,
            transformObjectKeys: true,
          },
          ['excluded_bundle_name.js'] // Optional: skip specific files if needed
        )
      );
    }

    return config;
  },

  // ✅ External image domain configuration
  images: {
   domains: ['camelfoundation-domaap.ngrok.app', 'camelfoundation-domaap-api.ngrok.app'], // Replace with your actual image host domains

  },

  //  Clean public-facing donation URLs while preserving internal structure
  async rewrites() {
    return [
      { source: '/donate', destination: '/donate' },
      { source: '/donate/type', destination: '/donate/steps/donationOptions' },
      { source: '/donate/personal', destination: '/donate/steps/personalDetails' },
      { source: '/donate/address', destination: '/donate/steps/addressDetails' },
      { source: '/donate/gift-aid', destination: '/donate/steps/giftAidDetails' },
      { source: '/donate/payment', destination: '/donate/steps/paymentDetails' },
      { source: '/donate/subscription', destination: '/donate/steps/subscriptionDetails' },
      { source: '/donate/confirm', destination: '/donate/steps/confirmationDetails' },
    ];
  },
};

export default nextConfig;
