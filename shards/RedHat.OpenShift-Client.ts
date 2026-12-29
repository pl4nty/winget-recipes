export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mirror.openshift.com/pub/openshift-v4/clients/ocp/stable/release.txt',
		regex: /Name:\s+(?<version>\d+\.\d+\.\d+)\s/i,
	},
	urls: [
		{
			url: 'https://mirror.openshift.com/pub/openshift-v4/clients/ocp/{version}/openshift-client-windows.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
