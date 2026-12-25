export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sylikc',
		repo: 'jpegview',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/sylikc/jpegview/releases/download/{github.rawTag}/JPEGView32_en-us_{version}.msi',
		'https://github.com/sylikc/jpegview/releases/download/{github.rawTag}/JPEGView64_en-us_{version}.msi',
	],
});
