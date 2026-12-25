export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tsl0922',
		repo: 'ImPlay',
	},
	urls: [
		'https://github.com/tsl0922/ImPlay/releases/download/{version}/ImPlay-{version}-win64.msi',
	],
});
