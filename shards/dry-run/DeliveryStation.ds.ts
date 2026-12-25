export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'delivery-station',
		repo: 'ds',
	},
	urls: [
		'https://github.com/delivery-station/ds/releases/download/v{version}/ds-windows-amd64.zip',
		'https://github.com/delivery-station/ds/releases/download/v{version}/ds-windows-arm64.zip',
	],
});
