export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://octopus.com/downloads/tentacle',
		regex: /Octopus\.Tentacle\.(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://download.octopusdeploy.com/octopus/Octopus.Tentacle.{version}.msi',
		'https://download.octopusdeploy.com/octopus/Octopus.Tentacle.{version}-x64.msi',
	],
});
