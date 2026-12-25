export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danstis',
		repo: 'rmstale',
	},
	urls: [
		'https://github.com/danstis/rmstale/releases/download/v{version}/rmstale_{version}_Windows_x86_64.zip',
		'https://github.com/danstis/rmstale/releases/download/v{version}/rmstale_{version}_Windows_i386.zip',
		'https://github.com/danstis/rmstale/releases/download/v{version}/rmstale_{version}_Windows_arm64.zip',
	],
});
