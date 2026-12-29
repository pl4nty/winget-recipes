export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vassalengine',
		repo: 'vassal',
	},
	urls: [
		'https://github.com/vassalengine/vassal/releases/download/{version}/VASSAL-{version}-windows-x86_32.exe',
		'https://github.com/vassalengine/vassal/releases/download/{version}/VASSAL-{version}-windows-x86_64.exe',
		'https://github.com/vassalengine/vassal/releases/download/{version}/VASSAL-{version}-windows-aarch64.exe',
	],
});
