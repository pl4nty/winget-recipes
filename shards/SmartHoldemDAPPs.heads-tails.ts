export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SmartHoldemDAPPs',
		repo: 'heads-tails',
		method: 'api-latest',
		assetRegex: /^heads-tails-win-[\d.]+\.exe$/,
	},
});
