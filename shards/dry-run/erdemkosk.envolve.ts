export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erdemkosk',
		repo: 'envolve',
	},
	urls: [
		'https://github.com/erdemkosk/envolve/releases/download/v{version}/envolve_Windows_i386.zip',
		'https://github.com/erdemkosk/envolve/releases/download/v{version}/envolve_Windows_x86_64.zip',
		'https://github.com/erdemkosk/envolve/releases/download/v{version}/envolve_Windows_arm64.zip',
	],
});
