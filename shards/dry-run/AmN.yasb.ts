export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amnweb',
		repo: 'yasb',
	},
	urls: [
		'https://github.com/amnweb/yasb/releases/download/v{version}/yasb-{version}-x64.msi',
		'https://github.com/amnweb/yasb/releases/download/v{version}/yasb-{version}-aarch64.msi',
	],
});
