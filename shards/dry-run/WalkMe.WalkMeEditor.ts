export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.walkme.com/download/',
		regex:
			/PerUserInstallers\/WalkMe Editor-(?<build>(?<version>\d+(?:\.\d+)+)-\d+)-commercial\.exe/i,
	},
	urls: [
		'https://cdn.walkme.com/walkme-editor/Container/Distributables/GA/x64/Windows/PerUserInstallers/WalkMe%20Editor-{captures.build}-commercial.exe',
		'https://cdn.walkme.com/walkme-editor/Container/Distributables/GA/x64/Windows/PerMachineInstallers/WalkMe%20Editor-{captures.build}-commercial.msi',
	],
});
