const { withBla } = require('../tools/bla/bundler.cjs');
/**
 * @type {import('next').NextConfig}
 */
module.exports = withBla({
	images: {
		domains: [
			"images.unsplash.com",
			"maps.googleapis.com",
			"openweathermap.org",
		],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**",
			},
		],
	},
});
