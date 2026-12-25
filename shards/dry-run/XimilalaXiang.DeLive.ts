export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XimilalaXiang',
		repo: 'DeLive',
	},
	urls: [
		'https://github.com/XimilalaXiang/DeLive/releases/download/v{version}/DeLive-{version}-x64.exe',
	],
});
