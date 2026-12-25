export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Helder-Telecom-ICT',
		repo: 'Helder-Recording-Download-tool-Public',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Helder-Telecom-ICT/Helder-Recording-Download-tool-Public/releases/download/{version}/HelderRDT.exe',
	],
});
