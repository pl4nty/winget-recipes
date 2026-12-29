export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://cdn.console.gotoresolve.com/dtc/update.json',
		regex: /dtc\/LMIResolveDesktopConsole-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://cdn.console.gotoresolve.com/dtc/LMIResolveDesktopConsole-{version}-x64.msi'],
});
