export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.walkme.com/download/',
		regex: /PerUserInstallers\/WalkMe Editor-(\d+(?:\.\d+)+)-0-commercial\.exe/i,
	},
	urls: [
		'https://cdn.walkme.com/walkme-editor/Container/Distributables/GA/x64/Windows/PerUserInstallers/WalkMe%20Editor-{version}-0-commercial.exe',
		'https://cdn.walkme.com/walkme-editor/Container/Distributables/GA/x64/Windows/PerMachineInstallers/WalkMe%20Editor-{version}-0-commercial.msi',
	],
});
