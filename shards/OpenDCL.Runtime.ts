export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opendcl',
		repo: 'OpenDCL',
	},
	urls: [
		'https://github.com/opendcl/OpenDCL/releases/download/v{version}/OpenDCL.Runtime.{version}.msi',
	],
});
