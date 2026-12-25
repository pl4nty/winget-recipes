export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CyberTimon',
		repo: 'RapidRAW',
	},
	urls: [
		'https://github.com/CyberTimon/RapidRAW/releases/download/v{version}/01_RapidRAW_v{version}_windows_x64.exe',
		'https://github.com/CyberTimon/RapidRAW/releases/download/v{version}/01_RapidRAW_v{version}_windows-11-arm_arm64.exe',
	],
});
