export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meop',
		repo: 'WinEnvEdit',
	},
	urls: [
		'https://github.com/meop/WinEnvEdit/releases/download/v{version}/WinEnvEdit-arm64.msi',
		'https://github.com/meop/WinEnvEdit/releases/download/v{version}/WinEnvEdit-x64.msi',
	],
});
