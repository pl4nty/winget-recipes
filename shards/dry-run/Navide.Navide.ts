export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Navide-dev',
		repo: 'Navide',
	},
	urls: [
		'https://github.com/Navide-dev/Navide/releases/download/v{version}/Navide-{version}-win-x64.exe',
		'https://github.com/Navide-dev/Navide/releases/download/v{version}/Navide-{version}-win-arm64.exe',
	],
});
