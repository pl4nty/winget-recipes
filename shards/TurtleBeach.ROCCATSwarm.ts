export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://acpv.prod.turtlebeach.com/support/software/us/376/ROCCAT-Swarm.zip'],
		regex: /\/ROCCAT_Swarm_(\d+(?:\.\d+)+)\.zip$/i,
	},
	urls: [
		{
			url: 'https://cdn.turtlebeach.com/device/software-standalone/roccat--swarm/ROCCAT_Swarm_{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://support.turtlebeach.com/s/downloads?language=en_US#/76/Roccat/ROCCAT-Swarm',
	},
});
