export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'youtubediscord',
		repo: 'zapret',
		method: 'api-latest',
		assetRegex: /^Zapret2Setup_21_0_0_6\.exe$/,
	},
});
