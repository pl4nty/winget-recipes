export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CJSen',
		repo: 'ReadBrief',
	},
	urls: [
		'https://github.com/CJSen/ReadBrief/releases/download/v{version}/ReadBrief_{version}_x64-setup.exe',
	],
});
