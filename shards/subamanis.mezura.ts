export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'subamanis',
		repo: 'mezura',
	},
	urls: [
		'https://github.com/subamanis/mezura/releases/download/v{version}/mezura-v{version}-windows-x86_64.zip',
	],
});
