/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    CLIENT_EMAIL: process.env.CLIENT_EMAIL,
    NODEMAILER_EMAIL: process.env.NODEMAILER_EMAIL,
    NODEMAILER_PASSWORD: process.env.NODEMAILER_PASSWORD,
  },
};

export default nextConfig;
