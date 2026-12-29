export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.lyncwizard.com/download.html',
		regex: /TeamsWizard_x64_v(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://www.lyncwizard.com/download/TeamsWizard_x86_v{version}.zip',
		'https://www.lyncwizard.com/download/TeamsWizard_x64_v{version}.zip',
	],
});
