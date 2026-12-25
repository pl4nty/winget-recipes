export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'buxuku',
		repo: 'SmartSub',
	},
	urls: [
		'https://github.com/buxuku/SmartSub/releases/download/v{version}/SmartSub_Windows_{version}_x64.exe',
	],
});
