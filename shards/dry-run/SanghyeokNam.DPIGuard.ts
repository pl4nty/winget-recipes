export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mrsshr',
		repo: 'dpiguard',
	},
	urls: [
		'https://github.com/mrsshr/dpiguard/releases/download/v{version}/dpiguard-{version}-x86.zip',
		'https://github.com/mrsshr/dpiguard/releases/download/v{version}/dpiguard-{version}-x64.zip',
	],
});
