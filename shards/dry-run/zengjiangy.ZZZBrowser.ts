export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zengjiangy',
		repo: 'ZZZ',
	},
	urls: [
		'https://github.com/zengjiangy/ZZZ/releases/download/v{version}/ZZZ-v{version}-win-x64.exe',
		'https://github.com/zengjiangy/ZZZ/releases/download/v{version}/ZZZ-v{version}-win-x86.exe',
		'https://github.com/zengjiangy/ZZZ/releases/download/v{version}/ZZZ-v{version}-win-arm64.exe',
	],
});
