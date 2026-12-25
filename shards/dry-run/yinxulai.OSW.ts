export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yinxulai',
		repo: 'osw',
	},
	urls: [
		'https://github.com/yinxulai/osw/releases/download/v{version}/OSW-{version}-win-x64.exe',
		'https://github.com/yinxulai/osw/releases/download/v{version}/OSW-{version}-win-arm64.exe',
	],
});
