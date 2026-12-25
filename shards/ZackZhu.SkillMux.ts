export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zack-zzq',
		repo: 'skillmux',
		method: 'api-latest',
		assetRegex: /^skillmux-[\d.]+-(?:x86_64|aarch64)-pc-windows-msvc\.exe$/i,
	},
});
