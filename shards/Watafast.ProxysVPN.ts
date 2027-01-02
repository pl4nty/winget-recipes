export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evilork',
		repo: 'proxysvpn-desktop',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
