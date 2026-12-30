export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ky3-git',
		repo: 'Vanish',
		method: 'api-latest',
		assetRegex: /^Vanish-setup-[\d.]+\.exe$/,
	},
});
