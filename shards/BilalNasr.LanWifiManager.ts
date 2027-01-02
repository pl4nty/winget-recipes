export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bilal-nasr',
		repo: 'lan-wifi-manager',
	},
	urls: [
		'https://github.com/bilal-nasr/lan-wifi-manager/releases/download/v{version}/LanWifiManager.exe',
	],
});
