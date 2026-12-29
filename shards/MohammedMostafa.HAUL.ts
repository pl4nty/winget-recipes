export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'omrg15603-netizen',
		repo: 'haul-releases',
	},
	urls: [
		'https://github.com/omrg15603-netizen/haul-releases/releases/download/v{version}/HAUL.Setup_{version}_x64.exe',
		'https://github.com/omrg15603-netizen/haul-releases/releases/download/v{version}/HAUL.Setup_{version}_x86.exe',
	],
});
