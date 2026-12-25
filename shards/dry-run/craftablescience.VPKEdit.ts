export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'craftablescience',
		repo: 'VPKEdit',
	},
	urls: [
		'https://github.com/craftablescience/VPKEdit/releases/download/v{version}/VPKEdit-Windows-Installer-msvc-Release.zip',
	],
});
