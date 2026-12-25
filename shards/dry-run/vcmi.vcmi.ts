export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vcmi',
		repo: 'vcmi',
	},
	urls: [
		'https://github.com/vcmi/vcmi/releases/download/{version}/VCMI-Windows-x64.exe',
		'https://github.com/vcmi/vcmi/releases/download/{version}/VCMI-Windows-x86.exe',
		'https://github.com/vcmi/vcmi/releases/download/{version}/VCMI-Windows-arm64.exe',
	],
});
