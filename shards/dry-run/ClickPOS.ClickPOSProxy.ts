export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Juszzy',
		repo: 'ClickPOS-Proxy',
	},
	urls: [
		'https://github.com/Juszzy/ClickPOS-Proxy/releases/download/v{version}/ClickPOS-Proxy-{version}.msi',
	],
});
