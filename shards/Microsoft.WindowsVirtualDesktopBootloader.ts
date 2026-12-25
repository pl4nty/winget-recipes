export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://go.microsoft.com/fwlink/?linkid=2311028'],
		regex: /\/Microsoft\.RDInfra\.RDAgentBootLoader\.Installer-x64-(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
});
