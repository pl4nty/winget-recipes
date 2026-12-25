export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xushengfeng',
		repo: 'eSearch',
	},
	urls: [
		'https://github.com/xushengfeng/eSearch/releases/download/{version}/eSearch-{version}-win32-x64.exe',
	],
});
