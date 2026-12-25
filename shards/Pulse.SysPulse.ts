export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'johnslva',
		repo: 'syspulse',
	},
	urls: [
		'https://github.com/johnslva/syspulse/releases/download/v{version}/SysPulse_{version}_setup.exe',
	],
});
