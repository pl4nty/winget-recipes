export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Devolutions',
		repo: 'jiffshot',
	},
	urls: [
		'https://github.com/Devolutions/jiffshot/releases/download/v{version}/Devolutions.Jiffshot-windows-x64-{version}.msi',
		'https://github.com/Devolutions/jiffshot/releases/download/v{version}/Devolutions.Jiffshot-windows-arm64-{version}.msi',
	],
});
