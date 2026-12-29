export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fergus',
		repo: 'wan-widget-for-unifi',
	},
	urls: [
		'https://github.com/fergus/wan-widget-for-unifi/releases/download/v{version}/WAN.Widget.for.UniFi_{version}_x64-setup.exe',
	],
});
